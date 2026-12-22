import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Profile } from "@/components/profile";
import { SectionRail } from "@/components/scroll-widgets";
import { Spacer } from "@/components/ui";
import { About, ExperienceSection, FeaturedProjects, LatestArticles, TechStack } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main aria-label="Main content" className="mx-auto min-h-[calc(100vh-120px)] max-w-3xl">
        <Profile />
        <div className="schema">
          <About />
          <ExperienceSection />
          <LatestArticles />
          <FeaturedProjects />
          <TechStack />
        </div>
        <Spacer />
      </main>
      <SectionRail />
      <Footer />
    </>
  );
}
