import type { HomeData } from "../types";
import { HomeHero } from "./HomeHero";
import { HomeServices } from "./HomeServices";
import { HomeProcess } from "./HomeProcess";

export function HomePage({ data }: { data: HomeData }) {
  return (
    <>
      <HomeHero hero={data.hero} />
      <HomeServices services={data.services} />
      <HomeProcess process={data.process} />
    </>
  );
}
