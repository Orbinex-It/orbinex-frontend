import type { HomeData } from "../types";
import { HomeHero } from "./HomeHero";
import { HomeFeaturedWork } from "./HomeFeaturedWork";
import { HomeProcess } from "./HomeProcess";
import { HomeServices } from "./HomeServices";
import { HomeIndustries } from "./HomeIndustries";
import { HomeWorkTogether } from "./HomeWorkTogether";

export function HomePage({ data }: { data: HomeData }) {
  return (
    <>
      <HomeHero hero={data.hero} />
      <HomeFeaturedWork />
      <HomeServices services={data.services} />
      <HomeProcess process={data.process} />
      <HomeIndustries />
      <HomeWorkTogether />
    </>
  );
}
