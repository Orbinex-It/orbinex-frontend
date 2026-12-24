import { ContactHero } from "@/modules/contact/components/ContactHero";
import { ContactForm } from "@/modules/contact/components/ContactForm";
import { ContactLocation } from "@/modules/contact/components/ContactLocation";
import { ContactNextSteps } from "@/modules/contact/components/ContactNextSteps";
import { ContactFAQ } from "@/modules/contact/components/ContactFAQ";
import { contactMetadata } from "@/modules/contact/data/contact";

export const metadata = contactMetadata;

export default function ContactPage() {
  return (
    <>
      <div className="bg-linear-to-b from-white to-[#FFF4F0] text-neutral-950">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20">
          <ContactHero />
          <ContactForm />
        </div>
      </div>

      <ContactLocation />
      <ContactNextSteps />
      <ContactFAQ />
    </>
  );
}
