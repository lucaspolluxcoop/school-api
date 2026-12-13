import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  validateSync,
} from 'class-validator'
import { plainToInstance } from 'class-transformer'
import { UsersService } from '../users/users.service'
import { INestApplicationContext } from '@nestjs/common'

class AdminCredentials {
  @IsEmail()
  SEED_ADMIN_EMAIL: string

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  SEED_ADMIN_PASSWORD: string
}

export async function adminSeed(
  app: INestApplicationContext,
  adminEmail: string,
  adminPass: string,
) {
  const plainObject = {
    SEED_ADMIN_EMAIL: adminEmail,
    SEED_ADMIN_PASSWORD: adminPass,
  }

  const validatedConfig = plainToInstance(AdminCredentials, plainObject)
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  })

  if (errors.length > 0) {
    throw new Error(errors.toString())
  }

  const service = app.get(UsersService)
  const user = await service.getUserByEmail(validatedConfig.SEED_ADMIN_EMAIL)
  if (!user) {
    await service.createUser(
      validatedConfig.SEED_ADMIN_EMAIL,
      validatedConfig.SEED_ADMIN_PASSWORD,
    )
  }
}
