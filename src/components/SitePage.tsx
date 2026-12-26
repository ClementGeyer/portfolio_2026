import type { SiteContent } from "@/content/types";
import SiteHeader from "./SiteHeader";
import Hero from "./Hero";
import PersonalProjects from "./PersonalProjects";
import SelectedWork from "./SelectedWork";
import About from "./About";
import Contact from "./Contact";
import SiteFooter from "./SiteFooter";

export default function SitePage({ c }: { c: SiteContent }) {
  return (
    <>
      <SiteHeader c={c} />
      <main id="main">
        <Hero c={c} />
        <PersonalProjects c={c} />
        <SelectedWork c={c} />
        <About c={c} />
        <Contact c={c} />
      </main>
      <SiteFooter c={c} />
    </>
  );
}
