import Separator from "@/components/common/Separator";
import Navbar from "@/components/header/Navbar";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import HeroSection from "@/components/home/HeroSection";
import AboutMe from "@/components/home/AboutMe";
import ContactMe from "@/components/home/ContactMe";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="h-full overflow-y-auto">
        <HeroSection />

        <Separator my="40px" />

        <FeaturedProjects />

        <Separator my="40px" />

        <AboutMe page="home" />

        <Separator my="40px" />

        <ContactMe />
      </div>
    </div>
  );
}
