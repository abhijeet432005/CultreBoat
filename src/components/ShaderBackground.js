"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

// Light theme only: slow domain-warped noise tinted with the theme colours.
// Dark theme keeps the plain navy body background, and no GPU work is done.
// Rendered at half resolution (it is soft anyway), ~30fps.
const FRAG = `precision highp float;varying vec2 v;uniform float uT,uK;uniform vec2 uRes,uM;uniform vec3 uA,uB,uC,uD;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return s;}
void main(){
  vec2 p=(v-.5)*vec2(uRes.x/uRes.y,1.)*1.6;
  float t=uT*.05;
  vec2 m=(uM-.5)*.25;
  vec2 q=vec2(fbm(p+t+m),fbm(p+vec2(5.2,1.3)-t));
  vec2 r=vec2(fbm(p+3.*q+vec2(1.7,9.2)+t*1.3),fbm(p+3.*q+vec2(8.3,2.8)-t));
  float f=fbm(p+3.*r);
  vec3 col=mix(uA,uB,smoothstep(.2,.8,f));
  col=mix(col,uC,smoothstep(.45,.95,length(q))*.5*uK);
  col=mix(col,uD,smoothstep(.6,1.,r.x)*.12*uK);
  float vg=smoothstep(1.2,.2,length(v-.5)*1.2);
  col=mix(uA,col,.55+.45*vg);
  gl_FragColor=vec4(col,1.);
}`;

const isDark = () => document.documentElement.dataset.theme !== "light";

export default function ShaderBackground() {
  const host = useRef(null);
  useEffect(() => {
    const el = host.current;
    THREE.ColorManagement.enabled = false;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "low-power" }); } catch { return; }
    const SCALE = 0.5;
    renderer.setPixelRatio(1);
    el.appendChild(renderer.domElement);

    const u = {
      uT: { value: 0 }, uK: { value: 0.45 }, uRes: { value: new THREE.Vector2(1, 1) }, uM: { value: new THREE.Vector2(.5, .5) },
      uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uC: { value: new THREE.Color() }, uD: { value: new THREE.Color() },
    };
    const scene = new THREE.Scene(), cam = new THREE.Camera();
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, fragmentShader: FRAG, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}" })));
    const render = () => renderer.render(scene, cam);

    const colors = () => {
      const s = getComputedStyle(document.documentElement), g = (n) => s.getPropertyValue(n).trim();
      u.uA.value.set(g("--deep")); u.uB.value.set(g("--sea")); u.uC.value.set(g("--blue")); u.uD.value.set(g("--signal"));
      if (!isDark()) render(); // draw now so the theme-switch snapshot already has the new colours
    };
    colors();
    const mo = new MutationObserver(colors);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    let W = 0, H = 0;
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (w === W && Math.abs(h - H) < 150) return; // ignore mobile address-bar jitter
      W = w; H = h;
      renderer.setSize(w * SCALE, h * SCALE, false);
      u.uRes.value.set(w, h); if (!isDark()) render();
    };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();

    const tm = new THREE.Vector2(.5, .5);
    const move = (e) => tm.set(e.clientX / innerWidth, 1 - e.clientY / innerHeight);
    addEventListener("pointermove", move);

    let raf, last = 0;
    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (isDark()) return;        // dark theme: no shader work at all
      if (t - last < 33) return;   // ~30fps
      last = t;
      u.uM.value.lerp(tm, 0.04);
      u.uT.value = t / 1000;
      render();
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { u.uT.value = 8; if (!isDark()) render(); }
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf); mo.disconnect(); ro.disconnect();
      removeEventListener("pointermove", move);
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);
  return <div className="bg-shader" ref={host} aria-hidden />;
}