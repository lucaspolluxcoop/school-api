import { Test, TestingModule } from '@nestjs/testing'
import { AuthService } from './auth.service'
import { UsersService } from '../users/users.service'
import { AuthRepository } from './auth.repository'
import { JwtService } from '@nestjs/jwt'
import { argonHashing } from '../utils/hashing/argon2id'
import { faker } from '@faker-js/faker'
import { refreshTokenHash } from '../utils/hashing/refresh-token-hash'

describe('AuthService', () => {
  let service: AuthService
  let user: { id: string; email: string; password: string }

  let fakeAuthRepository: {
    createSession: jest.Mock
    revokeSession: jest.Mock
    getUserIdBySession: jest.Mock
  }

  let fakeJwtService: { signAsync: jest.Mock }

  let fakeUsersService: { getLoginUserByEmail: jest.Mock }

  beforeEach(async () => {
    user = {
      id: faker.string.uuid(),
      email: 'test@test.com',
      password: await argonHashing('12341234'),
    }

    fakeUsersService = {
      getLoginUserByEmail: jest.fn().mockResolvedValue(user),
    }

    fakeAuthRepository = {
      createSession: jest.fn(),
      revokeSession: jest.fn().mockResolvedValue([1]),
      getUserIdBySession: jest.fn().mockResolvedValue(user.id),
    }

    fakeJwtService = {
      signAsync: jest.fn().mockResolvedValue('access-token'),
    }

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: fakeJwtService,
        },
        {
          provide: UsersService,
          useValue: fakeUsersService,
        },
        {
          provide: AuthRepository,
          useValue: fakeAuthRepository,
        },
      ],
    }).compile()

    service = module.get<AuthService>(AuthService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })

  describe('login', () => {
    // check access token, check refresh token, check user,
    it('should log in succesfully after providing valid credentials', async () => {
      const response = await service.login('test@test.com', '12341234')

      expect(response?.accessToken).toEqual('access-token')
      expect(response?.refreshToken).toHaveLength(128)
      expect(response?.user.id).toEqual(user.id)
      expect(fakeAuthRepository.createSession).toHaveBeenCalledWith(
        user.id,
        refreshTokenHash(response!.refreshToken),
      )
      expect(fakeJwtService.signAsync).toHaveBeenCalledWith({ sub: user.id })
    })

    // check verified password = null
    it('should not log in after providing wrong credentials', async () => {
      const response = await service.login('test@test.com', '12341222')

      expect(response).toBeNull()
      expect(fakeAuthRepository.createSession).not.toHaveBeenCalled()
      expect(fakeJwtService.signAsync).not.toHaveBeenCalled()
    })

    it('should not log in if is invalid user', async () => {
      fakeUsersService.getLoginUserByEmail.mockResolvedValue(undefined)

      const response = await service.login('test@test.com', '12341234')

      expect(response).toBeNull()
      expect(fakeAuthRepository.createSession).not.toHaveBeenCalled()
      expect(fakeJwtService.signAsync).not.toHaveBeenCalled()
    })

    it('should throw an error if password if corrupted', async () => {
      const falseUser = {
        id: faker.string.uuid(),
        email: 'test@test.com',
        password: '12341234',
      }
      fakeUsersService.getLoginUserByEmail.mockResolvedValue(falseUser)

      await expect(service.login('test@test.com', '12341234')).rejects.toThrow(
        `The registered password for user: ${falseUser.id} is corrupted`,
      )
    })
  })

  describe('logout', () => {
    it('should return false if cannot logout', async () => {
      fakeAuthRepository.revokeSession.mockResolvedValue([])
      const refreshToken = faker.string.alphanumeric(128)
      const response = await service.logout(refreshToken)

      expect(response).toBe(false)
      expect(fakeAuthRepository.revokeSession).toHaveBeenCalledWith(
        refreshTokenHash(refreshToken),
      )
    })

    it('should log out succesfully', async () => {
      const refreshToken = faker.string.alphanumeric(128)
      const response = await service.logout(refreshToken)

      expect(response).toBe(true)
      expect(fakeAuthRepository.revokeSession).toHaveBeenCalledWith(
        refreshTokenHash(refreshToken),
      )
    })
  })

  describe('refresh', () => {
    it('should refresh a token succesfully', async () => {
      const refreshToken = faker.string.alphanumeric(128)
      const response = await service.refresh(refreshToken)

      expect(response?.accessToken).toBe('access-token')
      expect(fakeAuthRepository.getUserIdBySession).toHaveBeenCalledWith(
        refreshTokenHash(refreshToken),
      )
      expect(fakeJwtService.signAsync).toHaveBeenCalledWith({ sub: user.id })
    })

    it('should return undefined if the user does not exist', async () => {
      fakeAuthRepository.getUserIdBySession.mockResolvedValue(undefined)
      const refreshToken = faker.string.alphanumeric(128)
      const response = await service.refresh(refreshToken)

      expect(response).toBeUndefined()
      expect(fakeAuthRepository.getUserIdBySession).toHaveBeenCalledWith(
        refreshTokenHash(refreshToken),
      )
      expect(fakeJwtService.signAsync).not.toHaveBeenCalled()
    })

    it('should rethrow any other error', async () => {
      const error = new Error('db down')
      fakeAuthRepository.createSession.mockRejectedValue(error)

      await expect(service.login('test@test.com', '12341234')).rejects.toBe(
        error,
      )
    })
  })
})
