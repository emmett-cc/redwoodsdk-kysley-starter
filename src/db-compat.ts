import { kyselyDb, setupKyselyDb } from './db-kysely'
import { createUser, findUserById, findUserByUsername } from './models/user'
import { createCredential, findCredentialById, findCredentialByCredentialId, updateCredentialCounter } from './models/credential'

// Create a compatibility layer that mimics the Prisma client interface
export class DbCompat {
  user = {
    create: async (args: { data: any }) => {
      return await createUser(args.data)
    },
    findUnique: async (args: { where: { id?: string; username?: string } }) => {
      if (args.where.id) {
        return (await findUserById(args.where.id)) || null
      }
      if (args.where.username) {
        return (await findUserByUsername(args.where.username)) || null
      }
      return null
    },
    findFirst: async (args: { where: { id?: string; username?: string } }) => {
      if (args.where.id) {
        return (await findUserById(args.where.id)) || null
      }
      if (args.where.username) {
        return (await findUserByUsername(args.where.username)) || null
      }
      return null
    }
  }

  credential = {
    create: async (args: { data: any }) => {
      return await createCredential(args.data)
    },
    findUnique: async (args: { where: { id?: string; credentialId?: string } }) => {
      if (args.where.id) {
        return (await findCredentialById(args.where.id)) || null
      }
      if (args.where.credentialId) {
        return (await findCredentialByCredentialId(args.where.credentialId)) || null
      }
      return null
    },
    findFirst: async (args: { where: { id?: string; credentialId?: string } }) => {
      if (args.where.id) {
        return (await findCredentialById(args.where.id)) || null
      }
      if (args.where.credentialId) {
        return (await findCredentialByCredentialId(args.where.credentialId)) || null
      }
      return null
    },
    update: async (args: { where: { credentialId: string }, data: { counter: number } }) => {
      return await updateCredentialCounter(args.where.credentialId, args.data.counter)
    }
  }

  $executeRawUnsafe: any = async (query: string) => {
    // This is a simplified implementation for the seed script
    // In a real application, you would need to parse the query and execute it with Kysely
    if (query.includes('DELETE FROM User')) {
      await kyselyDb.deleteFrom('User').execute()
    }
    if (query.includes('DELETE FROM sqlite_sequence')) {
      // SQLite specific, might not be needed for D1
    }
  }
}

export let dbCompat: DbCompat

export const setupDbCompat = async (env: Env) => {
  // Initialize Kysely database
  await setupKyselyDb(env)
  
  // Create the compatibility layer instance
  dbCompat = new DbCompat()
}