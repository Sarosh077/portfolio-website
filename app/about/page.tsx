import Capabilities from "@/components/about/Capabilities";
import MyExperience from "@/components/about/MyExperience";
import Separator from "@/components/common/Separator";
import Navbar from "@/components/header/Navbar";
import ContactMe from "@/components/home/ContactMe";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="h-full overflow-y-auto">
        <Capabilities />

        <Separator />

        <MyExperience />

        <Separator />

        <ContactMe />
      </div>
    </div>
  );
}
