import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const posts = sqliteTable("posts", {
  id: text("id").primaryKey(), slug: text("slug").notNull().unique(), title: text("title").notNull(),
  excerpt: text("excerpt"), body: text("body"), type: text("type").notNull(), status: text("status").notNull(),
  visibility: text("visibility").notNull(), tags: text("tags").notNull().default("[]"), featured: integer("featured").notNull().default(0),
  ownerEmail: text("owner_email").notNull(), createdAt: text("created_at").notNull(), updatedAt: text("updated_at").notNull(),
});

export const postMedia = sqliteTable("post_media", {
  id: text("id").primaryKey(), postId: text("post_id"), uploadGroup: text("upload_group").notNull(), objectKey: text("object_key").notNull(),
  name: text("name").notNull(), contentType: text("content_type").notNull(), visibility: text("visibility").notNull(), position: integer("position").notNull().default(0),
  ownerEmail: text("owner_email").notNull(), externalUrl: text("external_url"), createdAt: text("created_at").notNull(),
});
