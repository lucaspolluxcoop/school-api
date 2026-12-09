import { Module } from '@nestjs/common'
import { RolesService } from './roles.service'
import { DatabaseModule } from '../database/database.module'
import { RolesRepository } from './roles.repository'

@Module({
  imports: [DatabaseModule],
  providers: [RolesService, RolesRepository],
})
export class RolesModule {}
