import { Banner } from "@/components/banner";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Profile } from "@/components/profile";
import { SectionRail } from "@/components/scroll-widgets";
import { About, ExperienceSection, FeaturedProjects, LatestArticles, TechStack } from "@/components/sections";
import { Pattern } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Navbar />
      <main aria-label="Main content" className="mx-auto min-h-[calc(100vh-120px)] max-w-3xl">
        <Banner year={new Date().getFullYear()} />
        <Profile />
        <Pattern />
        <About />
        <Pattern />
        <ExperienceSection />
        <Pattern />
        <LatestArticles />
        <Pattern />
        <FeaturedProjects />
        <Pattern />
        <TechStack />
        <Pattern />
      </main>
      <SectionRail />
      <Footer />
    </>
  );
}
