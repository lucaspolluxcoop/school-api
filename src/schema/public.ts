import { boolean } from 'drizzle-orm/pg-core'
import { timestamp } from 'drizzle-orm/pg-core'
import { uuid, pgTable, varchar, unique } from 'drizzle-orm/pg-core'

export const permissions = pgTable('permissions', {
  id: uuid().defaultRandom().primaryKey(),
  code: varchar({ length: 50 }).unique().notNull(),
  description: varchar({ length: 256 }),
  created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
  updated_at: timestamp({ withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
})
export const schools = pgTable('schools', {
  id: uuid().defaultRandom().primaryKey(),
  name: varchar({ length: 256 }).notNull(),
  created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
  updated_at: timestamp({ withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
})

export const users = pgTable('users', {
  id: uuid().defaultRandom().primaryKey(),
  email: varchar({ length: 256 }).unique().notNull(),
  password: varchar({ length: 256 }).notNull(),
  is_active: boolean().default(true).notNull(),
  created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
  updated_at: timestamp({ withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
})

export const sessions = pgTable('sessions', {
  id: uuid().defaultRandom().primaryKey(),
  token_hash: varchar({ length: 256 }).unique().notNull(),
  user_id: uuid()
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  expires_at: timestamp({ withTimezone: true }).notNull(),
  revoked_at: timestamp({ withTimezone: true }),
  created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
  updated_at: timestamp({ withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
})

export const roles = pgTable(
  'roles',
  {
    id: uuid().defaultRandom().primaryKey(),
    code: varchar({ length: 256 }).notNull(),
    name: varchar({ length: 256 }).notNull(),
    is_system: boolean().default(false).notNull(),
    school_id: uuid()
      .references(() => schools.id, { onDelete: 'cascade' })
      .notNull(),
    created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp({ withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (t) => [unique('roles_code_school_id').on(t.code, t.school_id)],
)

export const userRoles = pgTable(
  'user_roles',
  {
    id: uuid().defaultRandom().primaryKey(),
    user_id: uuid()
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    role_id: uuid()
      .references(() => roles.id, { onDelete: 'cascade' })
      .notNull(),
    created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp({ withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (t) => [unique('user_roles_user_id_role_id').on(t.user_id, t.role_id)],
)

export const rolePermissions = pgTable(
  'role_permissions',
  {
    id: uuid().defaultRandom().primaryKey(),
    role_id: uuid()
      .references(() => roles.id, { onDelete: 'cascade' })
      .notNull(),
    permission_id: uuid()
      .references(() => permissions.id, { onDelete: 'cascade' })
      .notNull(),
    created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp({ withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    unique('role_permissions_role_id_permission_id').on(
      t.role_id,
      t.permission_id,
    ),
  ],
)

export type SelectUser = typeof users.$inferSelect
export type InsertUser = typeof users.$inferInsert

export type InsertPermission = typeof permissions.$inferInsert

export type InsertSchools = typeof schools.$inferInsert

export type InsertRoles = typeof roles.$inferInsert

export type InsertRolePermissions = typeof rolePermissions.$inferInsert

export type InsertUserRoles = typeof userRoles.$inferInsert
