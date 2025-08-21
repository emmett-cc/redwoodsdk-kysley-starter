import { DbCompat, setupDbCompat } from "./db-compat";

export type User = {
  id: string;
  username: string;
  createdAt: Date;
};

export let db: DbCompat;

export const setupDb = async (env: Env) => {
  await setupDbCompat(env);
  db = new DbCompat();
};
