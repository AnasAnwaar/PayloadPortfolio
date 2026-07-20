import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`portfolio_social_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`url\` text NOT NULL,
  	\`icon\` text DEFAULT 'code' NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_social_links_order_idx\` ON \`portfolio_social_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_social_links_parent_id_idx\` ON \`portfolio_social_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_navigation\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`target\` text NOT NULL,
  	\`icon\` text DEFAULT 'code' NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_navigation_order_idx\` ON \`portfolio_navigation\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_navigation_parent_id_idx\` ON \`portfolio_navigation\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_hero_metrics\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_hero_metrics_order_idx\` ON \`portfolio_hero_metrics\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_hero_metrics_parent_id_idx\` ON \`portfolio_hero_metrics\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_about_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_about_paragraphs_order_idx\` ON \`portfolio_about_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_about_paragraphs_parent_id_idx\` ON \`portfolio_about_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_education_section_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`date\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`subtitle\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_education_section_items_order_idx\` ON \`portfolio_education_section_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_education_section_items_parent_id_idx\` ON \`portfolio_education_section_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_certifications_section_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`date\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`subtitle\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_certifications_section_items_order_idx\` ON \`portfolio_certifications_section_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_certifications_section_items_parent_id_idx\` ON \`portfolio_certifications_section_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_specializations_section_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`description\` text NOT NULL,
  	\`icon\` text DEFAULT 'code' NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_specializations_section_items_order_idx\` ON \`portfolio_specializations_section_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_specializations_section_items_parent_id_idx\` ON \`portfolio_specializations_section_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_skills_section_categories_skills\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`symbol\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio_skills_section_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_skills_section_categories_skills_order_idx\` ON \`portfolio_skills_section_categories_skills\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_skills_section_categories_skills_parent_id_idx\` ON \`portfolio_skills_section_categories_skills\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_skills_section_categories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_skills_section_categories_order_idx\` ON \`portfolio_skills_section_categories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_skills_section_categories_parent_id_idx\` ON \`portfolio_skills_section_categories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_projects_section_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio_projects_section_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_projects_section_items_tags_order_idx\` ON \`portfolio_projects_section_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_projects_section_items_tags_parent_id_idx\` ON \`portfolio_projects_section_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_projects_section_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`url\` text NOT NULL,
  	\`description\` text NOT NULL,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_projects_section_items_order_idx\` ON \`portfolio_projects_section_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_projects_section_items_parent_id_idx\` ON \`portfolio_projects_section_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_projects_section_items_image_idx\` ON \`portfolio_projects_section_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio_contact_section_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text NOT NULL,
  	\`url\` text NOT NULL,
  	\`icon\` text DEFAULT 'code' NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`portfolio\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_contact_section_links_order_idx\` ON \`portfolio_contact_section_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_contact_section_links_parent_id_idx\` ON \`portfolio_contact_section_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`portfolio\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`design_accent_color\` text DEFAULT '#fa5252' NOT NULL,
  	\`design_background_color\` text DEFAULT '#050505' NOT NULL,
  	\`design_text_color\` text DEFAULT '#ffffff' NOT NULL,
  	\`design_muted_color\` text DEFAULT '#999999' NOT NULL,
  	\`design_panel_color\` text DEFAULT 'rgba(9,9,9,0.78)' NOT NULL,
  	\`design_border_color\` text DEFAULT '#565656' NOT NULL,
  	\`design_background_opacity\` numeric DEFAULT 0.3 NOT NULL,
  	\`design_background_media_id\` integer,
  	\`design_favicon_id\` integer,
  	\`design_logo_id\` integer,
  	\`design_profile_image_id\` integer,
  	\`design_round_text_image_id\` integer,
  	\`seo_title\` text NOT NULL,
  	\`seo_description\` text NOT NULL,
  	\`profile_designation\` text NOT NULL,
  	\`profile_email\` text NOT NULL,
  	\`profile_address\` text NOT NULL,
  	\`profile_copyright\` text NOT NULL,
  	\`profile_button_label\` text DEFAULT 'Get In Touch' NOT NULL,
  	\`hero_eyebrow\` text NOT NULL,
  	\`hero_heading\` text NOT NULL,
  	\`hero_highlight\` text NOT NULL,
  	\`hero_description\` text NOT NULL,
  	\`about_eyebrow\` text NOT NULL,
  	\`about_heading\` text NOT NULL,
  	\`about_highlight\` text NOT NULL,
  	\`education_section_eyebrow\` text NOT NULL,
  	\`education_section_heading\` text NOT NULL,
  	\`education_section_highlight\` text NOT NULL,
  	\`certifications_section_eyebrow\` text NOT NULL,
  	\`certifications_section_heading\` text NOT NULL,
  	\`certifications_section_highlight\` text NOT NULL,
  	\`specializations_section_eyebrow\` text NOT NULL,
  	\`specializations_section_heading\` text NOT NULL,
  	\`specializations_section_highlight\` text NOT NULL,
  	\`skills_section_eyebrow\` text NOT NULL,
  	\`skills_section_heading\` text NOT NULL,
  	\`skills_section_highlight\` text NOT NULL,
  	\`projects_section_eyebrow\` text NOT NULL,
  	\`projects_section_heading\` text NOT NULL,
  	\`projects_section_highlight\` text NOT NULL,
  	\`projects_section_button_label\` text NOT NULL,
  	\`projects_section_button_url\` text NOT NULL,
  	\`contact_section_eyebrow\` text NOT NULL,
  	\`contact_section_heading\` text NOT NULL,
  	\`contact_section_highlight\` text NOT NULL,
  	\`contact_section_description\` text NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`design_background_media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`design_favicon_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`design_logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`design_profile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`design_round_text_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`portfolio_design_design_background_media_idx\` ON \`portfolio\` (\`design_background_media_id\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_design_design_favicon_idx\` ON \`portfolio\` (\`design_favicon_id\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_design_design_logo_idx\` ON \`portfolio\` (\`design_logo_id\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_design_design_profile_image_idx\` ON \`portfolio\` (\`design_profile_image_id\`);`)
  await db.run(sql`CREATE INDEX \`portfolio_design_design_round_text_image_idx\` ON \`portfolio\` (\`design_round_text_image_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`portfolio_social_links\`;`)
  await db.run(sql`DROP TABLE \`portfolio_navigation\`;`)
  await db.run(sql`DROP TABLE \`portfolio_hero_metrics\`;`)
  await db.run(sql`DROP TABLE \`portfolio_about_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`portfolio_education_section_items\`;`)
  await db.run(sql`DROP TABLE \`portfolio_certifications_section_items\`;`)
  await db.run(sql`DROP TABLE \`portfolio_specializations_section_items\`;`)
  await db.run(sql`DROP TABLE \`portfolio_skills_section_categories_skills\`;`)
  await db.run(sql`DROP TABLE \`portfolio_skills_section_categories\`;`)
  await db.run(sql`DROP TABLE \`portfolio_projects_section_items_tags\`;`)
  await db.run(sql`DROP TABLE \`portfolio_projects_section_items\`;`)
  await db.run(sql`DROP TABLE \`portfolio_contact_section_links\`;`)
  await db.run(sql`DROP TABLE \`portfolio\`;`)
}
