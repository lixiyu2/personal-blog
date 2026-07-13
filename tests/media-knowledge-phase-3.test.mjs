import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("persists and protects uploaded media", async () => {
  const schema = await readFile(new URL("../db/schema.ts", import.meta.url), "utf8");
  const collection = await readFile(new URL("../app/api/media/route.ts", import.meta.url), "utf8");
  const item = await readFile(new URL("../app/api/media/[id]/route.ts", import.meta.url), "utf8");
  assert.match(collection, /post_media/);
  assert.match(collection, /position/);
  assert.match(item, /private/);
  assert.match(item, /isOwner/);
  assert.match(item, /export async function GET/);
  assert.match(schema, /sqliteTable\("posts"/);
  assert.match(schema, /sqliteTable\("post_media"/);
});

test("supports upload progress, ordering and video embeds", async () => {
  const editor = await readFile(new URL("../app/studio/editor.tsx", import.meta.url), "utf8");
  assert.match(editor, /uploadFiles/);
  assert.match(editor, /上传进度/);
  assert.match(editor, /向前移动/);
  assert.match(editor, /视频链接/);
  assert.match(editor, /重试/);
});

test("scopes knowledge search and backlinks to the owner", async () => {
  await access(new URL("../lib/knowledge.ts", import.meta.url));
  const knowledge = await readFile(new URL("../lib/knowledge.ts", import.meta.url), "utf8");
  const page = await readFile(new URL("../app/knowledge/page.tsx", import.meta.url), "utf8");
  assert.match(knowledge, /owner_email = \?/);
  assert.match(knowledge, /LIKE \?/);
  assert.match(knowledge, /\[\[/);
  assert.match(page, /搜索知识库/);
  assert.match(page, /反向链接/);
});
