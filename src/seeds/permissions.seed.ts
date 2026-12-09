import { PermissionsService } from '../permissions/permissions.service'
import { codes } from '../utils/constants/permissions'
import { INestApplicationContext } from '@nestjs/common'

export async function permissionSeeds(app: INestApplicationContext) {
  const service = app.get(PermissionsService)

  const permissions = codes.map((c) => {
    return {
      code: c,
      description: c,
    }
  })
  await service.bulkCreatePermission(permissions)
}
