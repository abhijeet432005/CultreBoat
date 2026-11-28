import Hero from "@/components/Hero";
import Studio from "@/components/Studio";
import Gallery from "@/components/Gallery";
import People from "@/components/People";
import Process from "@/components/Process";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import { marquee } from "@/data/about";

export default function About() {
  return (
    <main>
      <Hero /><Studio /><Gallery /><Marquee items={marquee} /><People /><Process /><Footer />
    </main>
  );
}
