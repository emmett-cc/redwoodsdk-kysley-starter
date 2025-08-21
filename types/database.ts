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