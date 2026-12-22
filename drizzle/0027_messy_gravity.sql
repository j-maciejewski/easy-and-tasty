-- Databases first created with `db:push` may already have these primary keys.
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = '"easy-and-tasty_account"'::regclass AND contype = 'p') THEN
    ALTER TABLE "easy-and-tasty_account" ADD CONSTRAINT "easy-and-tasty_account_provider_providerAccountId_pk" PRIMARY KEY("provider","providerAccountId");
  END IF;
END $$;--> statement-breakpoint
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = '"easy-and-tasty_authenticator"'::regclass AND contype = 'p') THEN
    ALTER TABLE "easy-and-tasty_authenticator" ADD CONSTRAINT "easy-and-tasty_authenticator_userId_credentialID_pk" PRIMARY KEY("userId","credentialID");
  END IF;
END $$;--> statement-breakpoint
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = '"easy-and-tasty_verificationToken"'::regclass AND contype = 'p') THEN
    ALTER TABLE "easy-and-tasty_verificationToken" ADD CONSTRAINT "easy-and-tasty_verificationToken_identifier_token_pk" PRIMARY KEY("identifier","token");
  END IF;
END $$;--> statement-breakpoint
CREATE INDEX "account_user_idx" ON "easy-and-tasty_account" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "event_identified_created_at_idx" ON "easy-and-tasty_event" USING btree ("created_at") WHERE "easy-and-tasty_event"."user_id" IS NOT NULL OR "easy-and-tasty_event"."visitor_hash" IS NOT NULL;