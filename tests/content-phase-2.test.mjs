import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("provides public section and post routes", async () => {
  await access(new URL("../app/[section]/page.tsx", import.meta.url));
  await access(new URL("../app/post/[slug]/page.tsx", import.meta.url));
  const queries = await readFile(new URL("../lib/posts.ts", import.meta.url), "utf8");
  assert.match(queries, /listPublished/);
  assert.match(queries, /getPublishedBySlug/);
  assert.match(queries, /visibility = 'public'/);
  assert.match(queries, /type != 'knowledge'/);
});

test("provides owner-scoped content management", async () => {
  const collection = await readFile(new URL("../app/api/content/route.ts", import.meta.url), "utf8");
  const item = await readFile(new URL("../app/api/content/[id]/route.ts", import.meta.url), "utf8");
  const studio = await readFile(new URL("../app/studio/editor.tsx", import.meta.url), "utf8");
  assert.match(collection, /export async function GET/);
  assert.match(item, /export async function PATCH/);
  assert.match(item, /export async function DELETE/);
  assert.match(item, /owner_email = \?/);
  assert.match(studio, /内容管理/);
  assert.match(studio, /confirm\(/);
});
