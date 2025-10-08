import { integer, pgTable, varchar, uuid } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: uuid().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  age: integer().notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  sessionToken: varchar({ length: 255 }).notNull().default(""),
  refreshToken: varchar({ length: 255 }).notNull().default(""),
});

export const youtubeTable = pgTable("youtube", {
  id: uuid().primaryKey(),
  title: varchar({ length: 255 }).notNull().default(""),
  videoId: varchar({ length: 255 }).notNull().default(""),
  description: varchar({ length: 255 }).notNull().default(""),
});

export const tiktokTable = pgTable("tiktok", {
  id: uuid().primaryKey(),
  title: varchar({ length: 255 }).notNull().default(""),
  photoId: varchar({ length: 255 }).notNull().default(""),
  videoId: varchar({ length: 255 }).notNull().default(""),
  description: varchar({ length: 255 }).notNull().default(""),
});

export const facebookTable = pgTable("facebook", {
  id: uuid().primaryKey(),
  title: varchar({ length: 255 }).notNull().default(""),
  videoId: varchar({ length: 255 }).notNull().default(""),
  photoId: varchar({ length: 255 }).notNull().default(""),
  description: varchar({ length: 255 }).notNull().default(""),
});

export const instagramTable = pgTable("instagram", {
  id: uuid().primaryKey(),
  title: varchar({ length: 255 }).notNull().default(""),
  photoId: varchar({ length: 255 }).notNull().default(""),
  videoId: varchar({ length: 255 }).notNull().default(""),
  description: varchar({ length: 255 }).notNull().default(""),
});
