import { INestApplicationContext } from '@nestjs/common'
import { RolesService } from '../roles/roles.service'
import { ADMIN_ROLE } from '../utils/constants/roles'
import { UsersService } from '../users/users.service'
import { UUID_JARDIN_TEST } from '../utils/constants/schools'

export async function userRolesSeed(
  app: INestApplicationContext,
  adminEmail: string,
) {
  const rolesService = app.get(RolesService)
  const usersService = app.get(UsersService)

  const roles = await rolesService.getAll()
  const adminRole = roles.find(
    (r) => r.code === ADMIN_ROLE && r.school_id === UUID_JARDIN_TEST,
  )

  if (!adminRole) {
    throw new Error('Admin role not found')
  }

  const user = await usersService.getUserByEmail(adminEmail)

  if (!user) {
    throw new Error('Admin user not found')
  }

  const userRole = [
    {
      user_id: user.id,
      role_id: adminRole.id,
    },
  ]

  await rolesService.bulkCreateUserRoles(userRole)
}
