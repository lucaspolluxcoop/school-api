import { argon2 as _argon2, randomBytes, timingSafeEqual } from 'crypto'
import { promisify } from 'util'
import { InvalidPasswordFormatError } from '../errors/invalid-password-format-error'

const argon2 = promisify(_argon2)

const initialParams = {
  parallelism: 1,
  tagLength: 32,
  memory: 19456,
  passes: 2,
}

export const argonHashing = async (password: string) => {
  const params = {
    ...initialParams,
    message: password,
    nonce: randomBytes(16),
  }

  const hash = (await argon2('argon2id', params)) as Buffer

  return `$argon2id$v=19$m=${initialParams.memory},t=${initialParams.passes},p=${initialParams.parallelism}$${params.nonce.toString('hex')}$${hash.toString('hex')}`
}

export const verifyPassword = async (
  hashedPassword: string,
  currentPassword: string,
) => {
  const storedFormat =
    /^\$argon2id\$v=19\$m=(\d+),t=(\d+),p=(\d+)\$([0-9a-f]{32})\$([0-9a-f]{64})$/

  const match = storedFormat.exec(hashedPassword)

  if (!match) {
    throw new InvalidPasswordFormatError()
  }

  const [, memory, passes, parallelism, stringNonce, stringHash] = match
  const registeredPassword = Buffer.from(stringHash, 'hex')
  const nonce = Buffer.from(stringNonce, 'hex')

  const params = {
    memory: Number(memory),
    passes: Number(passes),
    parallelism: Number(parallelism),
    tagLength: registeredPassword.length,
    message: currentPassword,
    nonce,
  }

  const hash = (await argon2('argon2id', params)) as Buffer

  return timingSafeEqual(hash, registeredPassword)
}
