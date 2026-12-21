import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/pages";
import { Container } from "@/components/layout/Container";
import { seoConfig } from "@/lib/seo/seo.config";

export function generateMetadata() {
  return pageMetadata("/");
}

export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center text-center">
      <PageJsonLd path="/" />
      <Container>
        <h1 className="text-3xl font-semibold">{seoConfig.siteName}</h1>
        <p className="mt-2 text-muted-foreground">Software Development &amp; IT Solutions</p>
      </Container>
    </main>
  );
}
