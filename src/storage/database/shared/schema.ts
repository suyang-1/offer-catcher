import { pgTable, serial, varchar, text, timestamp, jsonb, integer, index } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const healthCheck = pgTable("health_check", {
  id: serial().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});

// 用户画像表
export const userProfiles = pgTable(
  "user_profiles",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    name: varchar("name", { length: 128 }).notNull(),
    skills: jsonb("skills").notNull().default({}),
    personality: jsonb("personality").notNull().default({}),
    preference: jsonb("preference").notNull().default({}),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("user_profiles_created_at_idx").on(table.created_at),
  ]
);

// 岗位表
export const jobProfiles = pgTable(
  "job_profiles",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    title: varchar("title", { length: 256 }).notNull(),
    company: varchar("company", { length: 256 }),
    description: text("description"),
    skills_required: jsonb("skills_required").notNull().default({}),
    personality_fit: jsonb("personality_fit").notNull().default({}),
    preference: jsonb("preference").notNull().default({}),
    category: varchar("category", { length: 128 }),
    salary_range: varchar("salary_range", { length: 128 }),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("job_profiles_category_idx").on(table.category),
    index("job_profiles_created_at_idx").on(table.created_at),
  ]
);

// 匹配记录表
export const matchRecords = pgTable(
  "match_records",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    user_id: varchar("user_id", { length: 36 }).notNull().references(() => userProfiles.id),
    job_id: varchar("job_id", { length: 36 }).notNull().references(() => jobProfiles.id),
    score: integer("score").notNull(),
    skill_score: integer("skill_score").notNull(),
    personality_score: integer("personality_score").notNull(),
    preference_score: integer("preference_score").notNull(),
    gaps: jsonb("gaps").notNull().default([]),
    suggestions: jsonb("suggestions").notNull().default([]),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("match_records_user_id_idx").on(table.user_id),
    index("match_records_job_id_idx").on(table.job_id),
    index("match_records_score_idx").on(table.score),
  ]
);
