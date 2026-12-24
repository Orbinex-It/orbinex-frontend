import { CTA, Topics } from "@/components/shared/PublicSections";
import { ServicesHero } from "./components/ServicesHero";
import { getHome } from "@/modules/home/homeApi";
import { HomeServices } from "@/modules/home/components/HomeServices";
export async function ServicesPage() {
  const { services } = await getHome();
  return (
    <>
      <ServicesHero />
      <HomeServices services={services} />
      <Topics
        title="Ways to work together"
        items={[
          [
            "Prototype",
            "Test one idea with interactive screens before committing to a full build.",
          ],
          [
            "Product build",
            "Plan, design and release a website or application.",
          ],
          [
            "Integration",
            "Connect existing tools and automate routine handoffs.",
          ],
        ]}
      />
      <CTA />
    </>
  );
}
