import { Inject, Injectable } from '@nestjs/common'
import { DATABASE_CONN } from '../utils/constants/database'
import { NodePgDatabase } from 'drizzle-orm/node-postgres'
import {
  InsertRolePermissions,
  InsertRoles,
  InsertUserRoles,
  rolePermissions,
  roles,
  userRoles,
} from '../schema/public'

@Injectable()
export class RolesRepository {
  constructor(@Inject(DATABASE_CONN) private readonly db: NodePgDatabase) {}

  async getAll() {
    return await this.db.select().from(roles)
  }

  async bulkCreate(currentRoles: InsertRoles[]) {
    return await this.db
      .insert(roles)
      .values(currentRoles)
      .onConflictDoNothing()
  }

  async bulkCreateRolePermissions(
    currentRolePermissions: InsertRolePermissions[],
  ) {
    return await this.db
      .insert(rolePermissions)
      .values(currentRolePermissions)
      .onConflictDoNothing()
  }

  async bulkCreateUserRoles(currentUserRoles: InsertUserRoles[]) {
    return await this.db
      .insert(userRoles)
      .values(currentUserRoles)
      .onConflictDoNothing()
  }
}
