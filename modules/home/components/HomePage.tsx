import type { HomeData } from "../types";
import { HomeHero } from "./HomeHero";
import { HomeFeaturedWork } from "./HomeFeaturedWork";
import { HomeProcess } from "./HomeProcess";

export function HomePage({ data }: { data: HomeData }) {
  return (
    <>
      <HomeHero hero={data.hero} />
      <HomeFeaturedWork />
      <HomeProcess process={data.process} />
    </>
  );
}
