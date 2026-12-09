import { NestFactory } from '@nestjs/core'
import { AppModule } from '../app.module'
import { adminSeed } from './admin.seed'
import { permissionSeeds } from './permissions.seed'
import { schoolSeed } from './schools.seed'

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule)

  try {
    await adminSeed(app)
    await permissionSeeds(app)
    await schoolSeed(app)
  } finally {
    await app.close()
  }
}
void bootstrap()
