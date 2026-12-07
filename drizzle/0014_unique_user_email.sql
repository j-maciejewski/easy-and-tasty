-- Emails are now stored trimmed and lowercased and must be unique case-insensitively.
-- Abort (without touching any data) if existing rows would collide; those accounts must be
-- merged or removed by hand first. The error only reports a count to keep emails out of logs.
DO $$
DECLARE
  duplicate_count integer;
BEGIN
  SELECT count(*) INTO duplicate_count
  FROM (
    SELECT lower(trim("email"))
    FROM "easy-and-tasty_user"
    GROUP BY lower(trim("email"))
    HAVING count(*) > 1
  ) AS duplicates;

  IF duplicate_count > 0 THEN
    RAISE EXCEPTION 'Cannot add unique index on lower(email): % email address(es) are shared by multiple users. Resolve them manually, then rerun the migration.', duplicate_count;
  END IF;
END $$;--> statement-breakpoint
UPDATE "easy-and-tasty_user" SET "email" = lower(trim("email")) WHERE "email" <> lower(trim("email"));--> statement-breakpoint
CREATE UNIQUE INDEX "user_email_lower_idx" ON "easy-and-tasty_user" USING btree (lower("email"));
