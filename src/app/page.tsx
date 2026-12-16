import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { HowIWork } from "@/components/HowIWork";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { SiteFooter } from "@/components/SiteFooter";
import { Spotlight } from "@/components/Motion";

export default function Home() {
  return (
    <>
      <Spotlight />
      <SiteHeader />
      <main>
        <Hero />
        <ProjectsSection />
        <HowIWork />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
