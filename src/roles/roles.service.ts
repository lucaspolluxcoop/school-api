import { Injectable } from '@nestjs/common'
import { RolesRepository } from './roles.repository'
import { InsertRoles } from '../schema/public'

@Injectable()
export class RolesService {
  constructor(private readonly repository: RolesRepository) {}

  async bulkCreateRoles(roles: InsertRoles[]) {
    return await this.repository.bulkCreate(roles)
  }
}
