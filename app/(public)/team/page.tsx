import { TeamHero } from "@/modules/team/components/TeamHero";
import { TeamLeadership } from "@/modules/team/components/TeamLeadership";
import { TeamMembers } from "@/modules/team/components/TeamMembers";
import { TeamLife } from "@/modules/team/components/TeamLife";
import { TeamJoin } from "@/modules/team/components/TeamJoin";
import { TeamWorkTogether } from "@/modules/team/components/TeamWorkTogether";

export const metadata = {
  title: "Our Team",
  description:
    "Meet the creative minds and talented professionals behind Orbinex IT.",
};

export default function TeamPage() {
  return (
    <>
      <TeamHero />
      <TeamLeadership />
      <TeamMembers />
      <TeamLife />
      <TeamJoin />
      <TeamWorkTogether />
    </>
  );
}
