import { NestFactory } from '@nestjs/core'
import { AppModule } from '../app.module'
import { adminSeed } from './admin.seed'
import { permissionsSeed } from './permissions.seed'
import { schoolsSeed } from './schools.seed'
import { rolesSeed } from './roles.seed'

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule)

  try {
    await adminSeed(app)
    await permissionsSeed(app)
    await schoolsSeed(app)
    await rolesSeed(app)
  } finally {
    await app.close()
  }
}
void bootstrap()
