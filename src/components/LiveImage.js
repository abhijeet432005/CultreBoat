"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

// Minimal liquid hover: the image is dragged along the pointer's velocity,
// eases from a slight zoom to its natural size, and leans toward the cursor.
// Falls back to a plain <img> if WebGL is unavailable or motion is reduced.
const FRAG = `precision highp float;varying vec2 v;uniform sampler2D uTex;uniform vec2 uM,uV,uScale;uniform float uH;
void main(){
  vec2 d=v-uM;
  float f=smoothstep(.55,0.,length(d));              // soft falloff around the pointer
  float zoom=mix(.93,1.,uH);                          // rests zoomed in, relaxes on hover
  vec2 uv=(v-.5)*uScale*zoom+.5;
  uv+=(uM-.5)*.025*uH;                                // slight lean toward the cursor
  uv-=uV*f*1.6;                                       // liquid drag along movement
  uv+=d*f*.035*uH;                                    // gentle bulge under the pointer
  gl_FragColor=texture2D(uTex,uv);
}`;

export default function LiveImage({ src, alt }) {
  const host = useRef(null), fb = useRef(null);
  useEffect(() => {
    const el = host.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.domElement.className = "live-canvas";
    el.appendChild(renderer.domElement);

    const u = {
      uTex: { value: null }, uM: { value: new THREE.Vector2(.5, .5) }, uV: { value: new THREE.Vector2() },
      uScale: { value: new THREE.Vector2(1, 1) }, uH: { value: 0 },
    };
    const scene = new THREE.Scene(), cam = new THREE.Camera();
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, fragmentShader: FRAG, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}" })));

    let ta = 1, ready = false, seen = false, dirty = true, raf, th = 0;
    const tm = new THREE.Vector2(.5, .5), diff = new THREE.Vector2();

    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h);
      const ca = w / h; u.uScale.value.set(...(ca > ta ? [1, ta / ca] : [ca / ta, 1])); dirty = true;
    };
    new THREE.TextureLoader().load(src, (t) => { u.uTex.value = t; ta = t.image.width / t.image.height; ready = true; fit(); fb.current.style.opacity = 0; });

    const ro = new ResizeObserver(fit); ro.observe(el);
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting)); io.observe(el);

    const move = (e) => { const r = el.getBoundingClientRect(); tm.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height); };
    const enter = (e) => { move(e); u.uM.value.copy(tm); th = 1; };   // start under the pointer, no sweep from centre
    const leave = () => (th = 0);
    el.addEventListener("pointermove", move); el.addEventListener("pointerenter", enter); el.addEventListener("pointerleave", leave);

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!ready || !seen) return;
      u.uH.value += (th - u.uH.value) * 0.07;
      diff.copy(tm).sub(u.uM.value);                 // how far the pointer is ahead = velocity
      u.uM.value.addScaledVector(diff, 0.12);
      u.uV.value.lerp(diff.clampLength(0, 0.06), 0.12);
      const active = th || u.uH.value > 0.002 || u.uV.value.length() > 0.0003;
      if (!active && !dirty) return;                 // idle = no GPU work
      u.uV.value.multiplyScalar(active ? 1 : 0);
      renderer.render(scene, cam); dirty = false;
    };
    loop();

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerenter", enter); el.removeEventListener("pointerleave", leave);
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [src]);

  return (
    <div className="live" ref={host} data-cursor="View">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={fb} src={src} alt={alt} className="live-fb" />
    </div>
  );
}