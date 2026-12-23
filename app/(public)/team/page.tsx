import { TeamHero } from "@/modules/team/components/TeamHero";
import TeamJoin from "@/modules/team/components/TeamJoin";
import { TeamLeadership } from "@/modules/team/components/TeamLeadership";
import TeamLife from "@/modules/team/components/TeamLife";
import { TeamMembers } from "@/modules/team/components/TeamMembers";

export const metadata = {
  title: "Our Team",
  description:
    "Meet the designers, developers and testers behind Orbinex IT in Dhaka.",
};

export default function TeamPage() {
  return (
    <>
      <TeamHero />
      <TeamLeadership />
      <TeamMembers />
      <TeamLife />
      <TeamJoin />
    </>
  );
}
