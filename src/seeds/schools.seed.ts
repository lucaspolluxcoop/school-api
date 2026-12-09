import { INestApplicationContext } from '@nestjs/common'
import { schoolSeedData } from '../utils/constants/schools'
import { SchoolsService } from '../schools/schools.service'

export async function schoolsSeed(app: INestApplicationContext) {
  const service = app.get(SchoolsService)
  await service.bulkCreateSchools(schoolSeedData)
}
