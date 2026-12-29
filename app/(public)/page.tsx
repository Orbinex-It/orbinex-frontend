import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/pages";
import { HomePage } from "@/modules/home/components/HomePage";

export const revalidate = 300;

export function generateMetadata() {
  return pageMetadata("/");
}

export default function Home() {
  return (
    <>
      <PageJsonLd path="/" />
      <HomePage />
    </>
  );
}
