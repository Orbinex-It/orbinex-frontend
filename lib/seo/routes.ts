import { readdirSync } from "node:fs";
import { join } from "node:path";

// Only concrete public pages belong in the automatic sitemap.
export function discoverPages(root: string) {
  const pages: string[] = [];
  const excluded: string[] = [];
  const dynamic: string[] = [];

  function visit(dir: string, parts: string[], hidden: boolean) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const name = entry.name;
      if (entry.isDirectory()) {
        if (/^[_@]|^\(\./.test(name)) continue;
        const group = name.startsWith("(") && name.endsWith(")");
        visit(
          join(dir, name),
          group ? parts : [...parts, name],
          hidden || ["(auth)", "(private)", "admin", "api"].includes(name),
        );
      } else if (/^page\.[jt]sx?$/.test(name)) {
        const path = "/" + parts.join("/");
        if (path.includes("[")) {
          if (!hidden) dynamic.push(path);
        } else if (hidden) excluded.push(path);
        else pages.push(path);
      }
    }
  }

  visit(root, [], false);
  return { pages: pages.sort(), excluded: excluded.sort(), dynamic };
}
