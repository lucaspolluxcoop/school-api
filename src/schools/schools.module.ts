import { Module } from '@nestjs/common'
import { SchoolsService } from './schools.service'
import { DatabaseModule } from '../database/database.module'
import { SchoolsRepository } from './schools.repository'

@Module({
  imports: [DatabaseModule],
  providers: [SchoolsService, SchoolsRepository],
})
export class SchoolsModule {}
