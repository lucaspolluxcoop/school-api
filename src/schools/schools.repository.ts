import { Inject, Injectable } from '@nestjs/common'
import { InsertSchools, schools } from '../schema/public'
import { DATABASE_CONN } from '../utils/constants/database'
import { NodePgDatabase } from 'drizzle-orm/node-postgres'

@Injectable()
export class SchoolsRepository {
  constructor(@Inject(DATABASE_CONN) private readonly db: NodePgDatabase) {}

  async bulkCreate(currentSchools: InsertSchools[]) {
    return await this.db
      .insert(schools)
      .values(currentSchools)
      .onConflictDoNothing()
  }
}
