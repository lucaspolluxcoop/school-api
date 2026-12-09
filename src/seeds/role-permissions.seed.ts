import { INestApplicationContext } from '@nestjs/common'
import { RolesService } from '../roles/roles.service'
import { PermissionsService } from '../permissions/permissions.service'
import { ADMIN_ROLE } from '../utils/constants/roles'

export async function rolePermissionsSeed(app: INestApplicationContext) {
  const rolesService = app.get(RolesService)
  const permissionsService = app.get(PermissionsService)

  const permissions = await permissionsService.getAll()
  const roles = await rolesService.getAll()

  const adminRoles = roles.filter((r) => r.code === ADMIN_ROLE)

  const rolePermissions = adminRoles.flatMap((r) => {
    return permissions.map((p) => ({
      role_id: r.id,
      permission_id: p.id,
    }))
  })

  await rolesService.bulkCreateRolePermissions(rolePermissions)
}
