import { INestApplicationContext } from '@nestjs/common'
import { roleSeedData } from '../utils/constants/roles'
import { RolesService } from '../roles/roles.service'

export async function rolesSeed(app: INestApplicationContext) {
  const service = app.get(RolesService)
  await service.bulkCreateRoles(roleSeedData)
}
