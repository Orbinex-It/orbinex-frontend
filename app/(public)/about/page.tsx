import { AboutHero } from "@/modules/about/components/AboutPage";
import { AboutWhoWeAre } from "@/modules/about/components/AboutWhoWeAre";
import { AboutMissionVision } from "@/modules/about/components/AboutMissionVision";
import { AboutCoreValues } from "@/modules/about/components/AboutCoreValues";
import { AboutWhyChooseUs } from "@/modules/about/components/AboutWhyChooseUs";
import { AboutMeetTeam } from "@/modules/about/components/AboutMeetTeam";
import { AboutWorkTogether } from "@/modules/about/components/AboutWorkTogether";

export const metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutWhoWeAre />
      <AboutMissionVision />
      <AboutCoreValues />
      <AboutWhyChooseUs />
      <AboutMeetTeam />
      <AboutWorkTogether />
    </>
  );
}
