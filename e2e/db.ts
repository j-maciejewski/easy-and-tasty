import postgres from "postgres";

/** Direct access to the e2e database, for seeding rows the UI can't create (e.g. backdated users). */
export const connectDb = () => {
  const url = process.env.DATABASE_URL;
  if (!url)
    throw new Error("DATABASE_URL must point at the local e2e database");
  return postgres(url, { max: 1 });
};
