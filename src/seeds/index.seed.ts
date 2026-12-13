import { NestFactory } from '@nestjs/core'
import { AppModule } from '../app.module'
import { adminSeed } from './admin.seed'
import { permissionsSeed } from './permissions.seed'
import { schoolsSeed } from './schools.seed'
import { rolesSeed } from './roles.seed'
import { rolePermissionsSeed } from './role-permissions.seed'
import { userRolesSeed } from './user-roles.seed'
import { ConfigService } from '@nestjs/config'

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule)

  const configService = app.get(ConfigService)
  const adminEmail = configService.getOrThrow<string>('SEED_ADMIN_EMAIL')
  const adminPass = configService.getOrThrow<string>('SEED_ADMIN_PASSWORD')

  try {
    await adminSeed(app, adminEmail, adminPass)
    await permissionsSeed(app)
    await schoolsSeed(app)
    await rolesSeed(app)
    await rolePermissionsSeed(app)
    await userRolesSeed(app, adminEmail)
  } finally {
    await app.close()
  }
}
void bootstrap()
