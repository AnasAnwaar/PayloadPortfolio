import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`profile_button_url\` text DEFAULT 'mailto:adeela88sal@gmail.com' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`navigation_settings_menu_label\` text DEFAULT 'Menu' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`navigation_settings_open_menu_label\` text DEFAULT 'Open navigation' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`navigation_settings_close_menu_label\` text DEFAULT 'Close navigation' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`hero_eyebrow_icon\` text DEFAULT 'code' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`hero_scroll_label\` text DEFAULT 'Go to projects' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`hero_scroll_target\` text DEFAULT '#portfolio' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`hero_scroll_symbol\` text DEFAULT '↓' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`about_eyebrow_icon\` text DEFAULT 'code' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`education_section_eyebrow_icon\` text DEFAULT 'code' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`certifications_section_eyebrow_icon\` text DEFAULT 'code' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`specializations_section_eyebrow_icon\` text DEFAULT 'code' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`skills_section_eyebrow_icon\` text DEFAULT 'code' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`projects_section_eyebrow_icon\` text DEFAULT 'code' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`portfolio\` ADD \`contact_section_eyebrow_icon\` text DEFAULT 'code' NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`profile_button_url\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`navigation_settings_menu_label\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`navigation_settings_open_menu_label\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`navigation_settings_close_menu_label\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`hero_eyebrow_icon\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`hero_scroll_label\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`hero_scroll_target\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`hero_scroll_symbol\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`about_eyebrow_icon\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`education_section_eyebrow_icon\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`certifications_section_eyebrow_icon\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`specializations_section_eyebrow_icon\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`skills_section_eyebrow_icon\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`projects_section_eyebrow_icon\`;`)
  await db.run(sql`ALTER TABLE \`portfolio\` DROP COLUMN \`contact_section_eyebrow_icon\`;`)
}
