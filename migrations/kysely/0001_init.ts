import { Kysely } from 'kysely'

export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('User')
    .addColumn('id', 'text', (col) => col.primaryKey())
    .addColumn('username', 'text', (col) => col.notNull())
    .addColumn('createdAt', 'text', (col) => col.notNull())
    .execute()

  await db.schema
    .createTable('Credential')
    .addColumn('id', 'text', (col) => col.primaryKey())
    .addColumn('userId', 'text', (col) => col.notNull())
    .addColumn('createdAt', 'text', (col) => col.notNull())
    .addColumn('credentialId', 'text', (col) => col.notNull())
    .addColumn('publicKey', 'blob', (col) => col.notNull())
    .addColumn('counter', 'integer', (col) => col.notNull().defaultTo(0))
    .addForeignKeyConstraint('userId', ['userId'], 'User', ['id'])
    .execute()

  await db.schema
    .createIndex('User_username_key')
    .on('User')
    .column('username')
    .unique()
    .execute()

  await db.schema
    .createIndex('Credential_userId_key')
    .on('Credential')
    .column('userId')
    .unique()
    .execute()

  await db.schema
    .createIndex('Credential_credentialId_key')
    .on('Credential')
    .column('credentialId')
    .unique()
    .execute()

  await db.schema
    .createIndex('Credential_credentialId_idx')
    .on('Credential')
    .column('credentialId')
    .execute()

  await db.schema
    .createIndex('Credential_userId_idx')
    .on('Credential')
    .column('userId')
    .execute()
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('Credential').execute()
  await db.schema.dropTable('User').execute()
}