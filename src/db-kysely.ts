import { D1Dialect } from 'kysely-d1'
import { Kysely } from 'kysely'
import { Database } from '../types/database'

export let kyselyDb: Kysely<Database>

export const setupKyselyDb = async (env: Env) => {
  kyselyDb = new Kysely<Database>({
    dialect: new D1Dialect({ database: env.DB }),
  })
}