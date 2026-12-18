import type { SiteContent } from "@/content/types";
import SiteHeader from "./SiteHeader";
import Hero from "./Hero";
import Services from "./Services";
import TechStack from "./TechStack";
import SelectedWork from "./SelectedWork";
import Process from "./Process";
import About from "./About";
import Contact from "./Contact";
import SiteFooter from "./SiteFooter";
import ScrollEffects from "./ScrollEffects";

export default function SitePage({ c }: { c: SiteContent }) {
  return (
    <>
      <SiteHeader c={c} />
      <main id="main">
        <Hero c={c} />
        <Services c={c} />
        <TechStack c={c} />
        <SelectedWork c={c} />
        <Process c={c} />
        <About c={c} />
        <Contact c={c} />
      </main>
      <SiteFooter c={c} />
      <ScrollEffects />
    </>
  );
}
