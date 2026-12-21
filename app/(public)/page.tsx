import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/pages";
import { HomePage } from "@/modules/home/components/HomePage";
import { getHome } from "@/modules/home/homeApi";

export const revalidate = 300;

export function generateMetadata() {
  return pageMetadata("/");
}

export default async function Home() {
  const data = await getHome();
  return (
    <>
      <PageJsonLd path="/" />
      <HomePage data={data} />
    </>
  );
}
