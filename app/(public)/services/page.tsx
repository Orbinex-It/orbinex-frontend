import { ServicesHero } from "@/modules/services/components/ServicesHero";
import { ServicesTrustedBy } from "@/modules/services/components/ServicesTrustedBy";
import { ServicesOverview } from "@/modules/services/components/ServicesOverview";
import { ServicesWhyChooseUs } from "@/modules/services/components/ServicesWhyChooseUs";
import { ServicesFeaturedProjects } from "@/modules/services/components/ServicesFeaturedProjects";
import { ServicesTechnologies } from "@/modules/services/components/ServicesTechnology";
import { servicesMetadata } from "@/modules/services/data/services";
import { ServicesTestimonials } from "@/modules/services/components/ServicesTestimonials";
import { ServicesFAQ } from "@/modules/services/components/ServicesFAQ";
import { ServicesWorkTogether } from "@/modules/services/components/ServicesWorkTogether";

export const metadata = servicesMetadata;

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesTrustedBy />
      <ServicesOverview />
      <ServicesWhyChooseUs />
      <ServicesFeaturedProjects />
      <ServicesTechnologies />
      <ServicesTestimonials />
      <ServicesFAQ />
      <ServicesWorkTogether />
    </>
  );
}
