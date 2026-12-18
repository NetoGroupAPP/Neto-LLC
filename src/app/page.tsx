import "./home.css";
import { Atmosphere } from "@/components/animation/Atmosphere";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { AppShowcase } from "@/components/sections/AppShowcase";
import { Capabilities } from "@/components/sections/Capabilities";
import { Portfolio } from "@/components/sections/Portfolio";
import { Vision } from "@/components/sections/Vision";
import { Contact } from "@/components/sections/Contact";
export default function Home() {
  return (
    <main id="main" className="home-story">
      <Atmosphere />
      <Hero />
      <About />
      <Ecosystem />
      <AppShowcase home />
      <Portfolio home />
      <Capabilities home />
      <Vision />
      <Contact />
    </main>
  );
}
