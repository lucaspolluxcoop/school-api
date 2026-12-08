import { NestFactory } from '@nestjs/core'
import { AppModule } from '../app.module'
import { admin } from './admin'
import { permissions } from './permissions'

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule)

  try {
    await admin(app)
    await permissions(app)
  } finally {
    await app.close()
  }
}
void bootstrap()
