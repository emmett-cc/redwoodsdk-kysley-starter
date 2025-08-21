import { kyselyDb } from '../db-kysely'

// Simple UUID generator for demo purposes
// In a production environment, you might want to use a more robust UUID library
function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0,
      v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export const createUser = async (data: {
  id?: string
  username: string
}) => {
  const values: any = {
    id: data.id || generateUUID(),
    username: data.username,
    createdAt: new Date().toISOString()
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

export const findUserByUsername = async (username: string) => {
  const user = await kyselyDb.selectFrom('User')
    .selectAll()
    .where('username', '=', username)
    .executeTakeFirst()
  
  if (user) {
    return {
      ...user,
      createdAt: new Date(user.createdAt)
    }
  }
  
  return user
}