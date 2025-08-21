# Kysely Migration Guide

This document explains how we migrated from Prisma to Kysely for database operations in this project.

## Why Kysely?

Kysely is a type-safe query builder for TypeScript that provides several advantages over Prisma:

1. **Lighter weight**: Kysely has a smaller footprint than Prisma
2. **Better performance**: Direct SQL queries with less overhead
3. **More control**: Full control over SQL queries
4. **Type safety**: Strong typing with TypeScript

## Migration Process

### 1. Install Kysely Dependencies

We installed the following dependencies:
- `kysely`: The main Kysely library
- `kysely-d1`: D1 adapter for Kysely
- `kysely-do`: D1 dialect for Kysely (if needed)

### 2. Create Database Schema Types

We created TypeScript interfaces for our database schema in `types/database.ts`:

```typescript
import { Generated } from 'kysely'

// Define the database schema types for Kysely
export interface Database {
  User: UserTable
  Credential: CredentialTable
}

export interface UserTable {
  id: string
  username: string
  createdAt: Generated<Date>
}

export interface CredentialTable {
  id: string
  userId: string
  createdAt: Generated<Date>
  credentialId: string
  publicKey: Uint8Array
  counter: number
}
```

### 3. Create Kysely Database Instance

We created a Kysely database instance in `src/db-kysely.ts`:

```typescript
import { D1Dialect } from 'kysely-d1'
import { Kysely } from 'kysely'
import { Database } from '../types/database'

export let kyselyDb: Kysely<Database>

export const setupKyselyDb = async (env: Env) => {
  kyselyDb = new Kysely<Database>({
    dialect: new D1Dialect({ database: env.DB }),
  })
}
```

### 4. Implement Model Operations

We created model operations for User and Credential entities in `src/models/user.ts` and `src/models/credential.ts`:

```typescript
// Example from src/models/user.ts
import { kyselyDb } from '../db-kysely'

export const createUser = async (data: {
  id?: string
  username: string
}) => {
  const values: any = {
    username: data.username,
    createdAt: new Date().toISOString()
  }
  
  if (data.id) {
    values.id = data.id
  }
  
  return await kyselyDb.insertInto('User')
    .values(values)
    .returningAll()
    .executeTakeFirstOrThrow()
}

export const findUserById = async (id: string) => {
  const user = await kyselyDb.selectFrom('User')
    .selectAll()
    .where('id', '=', id)
    .executeTakeFirst()
  
  if (user) {
    return {
      ...user,
      createdAt: new Date(user.createdAt)
    }
  }
  
  return user
}
```

### 5. Create Compatibility Layer

To minimize changes to existing code, we created a compatibility layer in `src/db-compat.ts` that mimics the Prisma client interface:

```typescript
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
```

### 6. Update Existing Code

We updated the existing code to use the new compatibility layer:

```typescript
// In src/db.ts
import { DbCompat, setupDbCompat } from "./db-compat";

export type * from "@generated/prisma";

export let db: DbCompat;

export const setupDb = async (env: Env) => {
  await setupDbCompat(env);
  db = new DbCompat();
};
```

## Benefits of the Migration

1. **Reduced bundle size**: Removed heavy Prisma dependencies
2. **Better performance**: Direct SQL queries with Kysely
3. **More control**: Full control over database operations
4. **Type safety**: Strong typing with TypeScript
5. **Compatibility**: Minimal changes to existing code through the compatibility layer

## Future Improvements

1. **Add comprehensive tests**: Write tests for all database operations
2. **Improve error handling**: Add better error handling for database operations
3. **Add migrations**: Implement a proper migration system for schema changes
4. **Optimize queries**: Optimize database queries for better performance
