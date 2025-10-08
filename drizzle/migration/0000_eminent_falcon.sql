CREATE TABLE "facebook" (
	"id" uuid PRIMARY KEY NOT NULL,
	"title" varchar(255) DEFAULT '' NOT NULL,
	"videoId" varchar(255) DEFAULT '' NOT NULL,
	"photoId" varchar(255) DEFAULT '' NOT NULL,
	"description" varchar(255) DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "instagram" (
	"id" uuid PRIMARY KEY NOT NULL,
	"title" varchar(255) DEFAULT '' NOT NULL,
	"photoId" varchar(255) DEFAULT '' NOT NULL,
	"videoId" varchar(255) DEFAULT '' NOT NULL,
	"description" varchar(255) DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tiktok" (
	"id" uuid PRIMARY KEY NOT NULL,
	"title" varchar(255) DEFAULT '' NOT NULL,
	"photoId" varchar(255) DEFAULT '' NOT NULL,
	"videoId" varchar(255) DEFAULT '' NOT NULL,
	"description" varchar(255) DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"age" integer NOT NULL,
	"email" varchar(255) NOT NULL,
	"sessionToken" varchar(255) DEFAULT '' NOT NULL,
	"refreshToken" varchar(255) DEFAULT '' NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "youtube" (
	"id" uuid PRIMARY KEY NOT NULL,
	"title" varchar(255) DEFAULT '' NOT NULL,
	"videoId" varchar(255) DEFAULT '' NOT NULL,
	"description" varchar(255) DEFAULT '' NOT NULL
);
