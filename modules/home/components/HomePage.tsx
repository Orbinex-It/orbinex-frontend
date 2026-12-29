import { HomeHero } from "./HomeHero";
import { HomeFeaturedWork } from "./HomeFeaturedWork";
import { HomeServices } from "./HomeServices";
import { HomeProcess } from "./HomeProcess";
import { HomeIndustries } from "./HomeIndustries";
import { HomeWorkTogether } from "./HomeWorkTogether";
export function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeFeaturedWork />
      <HomeServices />
      <HomeProcess />
      <HomeIndustries />
      <HomeWorkTogether />
    </>
  );
}
