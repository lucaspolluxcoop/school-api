import { faker } from '@faker-js/faker'
import { argonHashing, verifyPassword } from './argon2id'
import { InvalidPasswordFormatError } from '../errors/invalid-password-format-error'
import { argon2 as _argon2, randomBytes } from 'crypto'
import { promisify } from 'util'

const argon2 = promisify(_argon2)

describe('Argon2', () => {
  let password: string
  let differentPassword: string
  let hashedPassword: string

  beforeEach(async () => {})

  it('should match a hashed password', async () => {
    password = faker.lorem.word()
    hashedPassword = await argonHashing(password)
    const result = await verifyPassword(hashedPassword, password)

    expect(result).toBe(true)
  })

  it('should not match a different hashed password', async () => {
    password = 'password1'
    differentPassword = 'password2'

    hashedPassword = await argonHashing(password)
    const result = await verifyPassword(hashedPassword, differentPassword)

    expect(result).toBe(false)
  })

  it('should not match a twice hashed password', async () => {
    password = faker.lorem.word()
    hashedPassword = await argonHashing(password)
    let hashedPassword2 = await argonHashing(password)
    expect(hashedPassword === hashedPassword2).toBe(false)
  })

  it('should reject with InvalidPasswordFormatError', async () => {
    password = faker.lorem.word()
    hashedPassword = 'asdsqweqewfadszzxcxvfdgw123rwe'
    await expect(verifyPassword(hashedPassword, password)).rejects.toThrow(
      InvalidPasswordFormatError,
    )
  })

  it('should verify a password hashed with different params', async () => {
    const nonce = randomBytes(16)
    const hash = (await argon2('argon2id', {
      message: 'password1',
      nonce,
      memory: 8192,
      passes: 3,
      parallelism: 1,
      tagLength: 32,
    })) as Buffer
    const salt = nonce.toString('hex')
    const digest = hash.toString('hex')
    const stored = `$argon2id$v=19$m=8192,t=3,p=1$${salt}$${digest}`

    await expect(verifyPassword(stored, 'password1')).resolves.toBe(true)
  })
})
