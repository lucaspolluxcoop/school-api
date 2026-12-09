import { Injectable } from '@nestjs/common'
import { InsertSchools } from '../schema/public'
import { SchoolsRepository } from './schools.repository'

@Injectable()
export class SchoolsService {
  constructor(private readonly repository: SchoolsRepository) {}

  async bulkCreateSchools(schools: InsertSchools[]) {
    return await this.repository.bulkCreate(schools)
  }
}
