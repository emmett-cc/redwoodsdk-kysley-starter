import { defineScript } from "rwsdk/worker";
import { kyselyDb, setupKyselyDb } from "@/db-kysely";

export default defineScript(async ({ env }) => {
  await setupKyselyDb(env);

  // Create User table
  await kyselyDb.schema
    .createTable('User')
    .addColumn('id', 'text', (col) => col.primaryKey())
    .addColumn('username', 'text', (col) => col.notNull())
    .addColumn('createdAt', 'text', (col) => col.notNull())
    .execute();

  // Create Credential table
  await kyselyDb.schema
    .createTable('Credential')
    .addColumn('id', 'text', (col) => col.primaryKey())
    .addColumn('userId', 'text', (col) => col.notNull())
    .addColumn('createdAt', 'text', (col) => col.notNull())
    .addColumn('credentialId', 'text', (col) => col.notNull())
    .addColumn('publicKey', 'blob', (col) => col.notNull())
    .addColumn('counter', 'integer', (col) => col.notNull().defaultTo(0))
    .addForeignKeyConstraint('userId', ['userId'], 'User', ['id'])
    .execute();

  // Create indexes
  await kyselyDb.schema
    .createIndex('User_username_key')
    .on('User')
    .column('username')
    .unique()
    .execute();

  await kyselyDb.schema
    .createIndex('Credential_userId_key')
    .on('Credential')
    .column('userId')
    .unique()
    .execute();

  await kyselyDb.schema
    .createIndex('Credential_credentialId_key')
    .on('Credential')
    .column('credentialId')
    .unique()
    .execute();

  await kyselyDb.schema
    .createIndex('Credential_credentialId_idx')
    .on('Credential')
    .column('credentialId')
    .execute();

  await kyselyDb.schema
    .createIndex('Credential_userId_idx')
    .on('Credential')
    .column('userId')
    .execute();

  console.log("✅ Finished creating tables and indexes");
});