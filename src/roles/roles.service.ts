import { Injectable } from '@nestjs/common'
import { RolesRepository } from './roles.repository'
import {
  InsertRolePermissions,
  InsertRoles,
  InsertUserRoles,
} from '../schema/public'

@Injectable()
export class RolesService {
  constructor(private readonly repository: RolesRepository) {}

  async getAll() {
    return await this.repository.getAll()
  }

  async bulkCreateRoles(roles: InsertRoles[]) {
    return await this.repository.bulkCreate(roles)
  }

  async bulkCreateRolePermissions(rolePermissions: InsertRolePermissions[]) {
    return await this.repository.bulkCreateRolePermissions(rolePermissions)
  }

  async bulkCreateUserRoles(userRoles: InsertUserRoles[]) {
    return await this.repository.bulkCreateUserRoles(userRoles)
  }
}
