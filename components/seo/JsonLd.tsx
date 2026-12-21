import { getSeoPages } from "@/lib/seo/pages";
import { buildWebPageSchema, type JsonLd as JsonLdData } from "@/lib/seo/structured-data";

function serializeJsonLd(value: JsonLdData): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

export function JsonLd({ data }: { data: JsonLdData }): React.ReactElement {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

export async function PageJsonLd({ path }: { path: string }) {
  const page = (await getSeoPages()).get(path);
  const data = buildWebPageSchema(path, page);
  return data ? <JsonLd data={data} /> : null;
}
