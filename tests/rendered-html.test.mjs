import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("renders Smoke Li's editorial journal", async () => {
  const [page, layout, pkg] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);
  assert.match(layout, /林间手记 · Smoke Li/);
  assert.match(page, /把路过的光/);
  for (const label of ["影像", "Vlog", "日记", "开发记录"]) assert.match(page, new RegExp(label));
  assert.match(page, /github\.com\/lixiyu2/);
  assert.doesNotMatch(`${page}${layout}${pkg}`, /codex-preview|react-loading-skeleton/);
});

test("ships protected authoring and knowledge surfaces", async () => {
  const [owner, content, hosting] = await Promise.all([
    readFile(new URL("../lib/owner.ts", import.meta.url), "utf8"),
    readFile(new URL("../lib/content.ts", import.meta.url), "utf8"),
    readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"),
  ]);
  assert.match(owner, /OWNER_EMAIL/);
  assert.match(owner, /toLowerCase/);
  assert.match(content, /type === "knowledge"/);
  assert.match(content, /type === "knowledge" \? "owner"/);
  assert.match(hosting, /"d1": "DB"/);
  assert.match(hosting, /"r2": "MEDIA"/);
  await access(new URL("../app/studio/page.tsx", import.meta.url));
  await access(new URL("../app/knowledge/page.tsx", import.meta.url));
  await assert.rejects(access(new URL("../app/_sites-preview", root)));
});
