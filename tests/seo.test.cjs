const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

function load(file, imports) {
  const result = {};
  const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  new Function("exports", "require", outputText)(result, id => imports[id] ?? require(id));
  return result;
}

test("public routes exclude auth and private groups", () => {
  const { discoverPages } = load("lib/seo/routes.ts", {});
  const routes = discoverPages("app");
  assert.ok(routes.pages.includes("/"));
  assert.ok(routes.excluded.includes("/login"));
  assert.ok(!routes.pages.includes("/login"));
});

test("feed metadata and sitemap only use matching public paths", async t => {
  process.env.SEO_ROUTES = JSON.stringify({
    pages: ["/", "/hidden"], excluded: ["/login"], dynamic: ["/posts/[slug]"],
  });
  process.env.SEO_FEED_URL = "https://example.test/feed";
  t.mock.method(globalThis, "fetch", async () => Response.json([
    { path: "/", title: "Home" }, { path: "/hidden", noIndex: true },
    { path: "/login" }, { path: "/unknown" }, { path: "//evil.test" },
    { path: "/posts/news", lastModified: "2026-01-01T00:00:00Z" },
    { path: "/posts/news/extra" },
  ]));
  const config = load("lib/seo/seo.config.ts", {});
  const metadata = load("lib/seo/metadata.ts", { "./seo.config": config });
  const pages = load("lib/seo/pages.ts", { "./metadata": metadata });
  const sitemap = load("app/sitemap.ts", {
    "@/lib/seo/pages": pages, "@/lib/seo/seo.config": config,
  });
  assert.equal((await pages.pageMetadata("/")).openGraph.title, "Home");
  assert.equal((await pages.pageMetadata("/hidden")).robots.index, false);
  const urls = await sitemap.default();
  assert.deepEqual(urls.map(item => new URL(item.url).pathname), ["/", "/posts/news"]);
  assert.equal(urls[1].lastModified, "2026-01-01T00:00:00Z");
});

test("page JSON-LD shares the site ID, uses feed values and skips noIndex", () => {
  const config = load("lib/seo/seo.config.ts", {});
  const { buildWebPageSchema, buildWebSiteSchema } = load("lib/seo/structured-data.ts", {
    "./seo.config": config,
  });
  const page = buildWebPageSchema("/news", {
    title: "News", image: "/cover.jpg", lastModified: "2026-01-01T00:00:00Z",
  });
  assert.equal(page.isPartOf["@id"], buildWebSiteSchema()["@id"]);
  assert.equal(page.name, "News");
  assert.equal(page.image, config.absoluteUrl("/cover.jpg"));
  assert.equal(page.dateModified, "2026-01-01T00:00:00Z");
  assert.equal(buildWebPageSchema("/").description, config.seoConfig.defaultDescription);
  assert.equal(buildWebPageSchema("/hidden", { noIndex: true }), null);
});
