import { INestApplicationContext } from '@nestjs/common'
import { schools } from '../utils/constants/schools'
import { SchoolsService } from '../schools/schools.service'

export async function schoolsSeed(app: INestApplicationContext) {
  const service = app.get(SchoolsService)
  await service.bulkCreateSchools(schools)
}
