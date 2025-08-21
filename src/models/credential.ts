import { kyselyDb } from '../db-kysely'

export const createCredential = async (data: {
  id?: string
  userId: string
  credentialId: string
  publicKey: Uint8Array
  counter: number
}) => {
  const values: any = {
    userId: data.userId,
    credentialId: data.credentialId,
    publicKey: data.publicKey,
    counter: data.counter,
    createdAt: new Date().toISOString()
  }
  
  if (data.id) {
    values.id = data.id
  }
  
  return await kyselyDb.insertInto('Credential')
    .values(values)
    .returningAll()
    .executeTakeFirstOrThrow()
}

export const findCredentialById = async (id: string) => {
  const credential = await kyselyDb.selectFrom('Credential')
    .selectAll()
    .where('id', '=', id)
    .executeTakeFirst()
  
  if (credential) {
    return {
      ...credential,
      createdAt: new Date(credential.createdAt)
    }
  }
  
  return credential
}

export const findCredentialByCredentialId = async (credentialId: string) => {
  const credential = await kyselyDb.selectFrom('Credential')
    .selectAll()
    .where('credentialId', '=', credentialId)
    .executeTakeFirst()
  
  if (credential) {
    return {
      ...credential,
      createdAt: new Date(credential.createdAt)
    }
  }
  
  return credential
}

export const updateCredentialCounter = async (credentialId: string, counter: number) => {
  const credential = await kyselyDb.updateTable('Credential')
    .set({ counter })
    .where('credentialId', '=', credentialId)
    .returningAll()
    .executeTakeFirst()
  
  if (credential) {
    return {
      ...credential,
      createdAt: new Date(credential.createdAt)
    }
  }
  
  return credential
}