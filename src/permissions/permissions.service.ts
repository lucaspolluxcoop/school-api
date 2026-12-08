import { Injectable } from '@nestjs/common'
import { PermissionsRepository } from './permissions.repository'
import { InsertPermission } from '../schema/public'

@Injectable()
export class PermissionsService {
  constructor(private readonly repository: PermissionsRepository) {}

  async getAll() {
    return await this.repository.getAll()
  }

  async bulkCreatePermission(permissions: InsertPermission[]) {
    return await this.repository.bulkCreate(permissions)
  }
}
