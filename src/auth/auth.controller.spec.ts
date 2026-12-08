import { Test, TestingModule } from '@nestjs/testing'
import { AuthController } from './auth.controller'
import { AuthService } from './auth.service'
import { ConfigService } from '@nestjs/config'
import { UsersService } from '../users/users.service'
import { JwtService } from '@nestjs/jwt'
import { faker } from '@faker-js/faker'
import { Response } from 'express'
import { type RequestWithUser } from '../types/request'
import {
  REFRESH_DURATION,
  REFRESH_TOKEN,
  REFRESH_TOKEN_PATH,
} from '../utils/constants/jwt'
import {
  BadRequestException,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common'

describe('AuthController', () => {
  let controller: AuthController
  let fakeAuthService: {
    login: jest.Mock
    logout: jest.Mock
    refresh: jest.Mock
  }
  let fakeUserService: {
    getUser: jest.Mock
  }

  let fakeRes: {
    cookie: jest.Mock
    clearCookie: jest.Mock
  }

  let fakeConfig: {
    getOrThrow: jest.Mock
  }

  const loginFakeResponse = {
    accessToken: 'access-token',
    refreshToken: faker.string.alphanumeric(128),
    user: {
      id: faker.string.uuid(),
      email: 'test@tet.com',
    },
  }

  const getUserFakeResponse = {
    id: faker.string.uuid(),
    email: 'test@tet.com',
  }

  beforeEach(async () => {
    fakeAuthService = {
      login: jest.fn().mockResolvedValue(loginFakeResponse),
      logout: jest.fn().mockResolvedValue(true),
      refresh: jest.fn().mockResolvedValue({ accessToken: 'access-token' }),
    }

    fakeUserService = {
      getUser: jest.fn().mockResolvedValue(getUserFakeResponse),
    }

    fakeRes = {
      cookie: jest.fn(),
      clearCookie: jest.fn(),
    }

    fakeConfig = {
      getOrThrow: jest.fn().mockReturnValue(false),
    }

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        JwtService,
        {
          provide: ConfigService,
          useValue: fakeConfig,
        },
        {
          provide: AuthService,
          useValue: fakeAuthService,
        },
        {
          provide: UsersService,
          useValue: fakeUserService,
        },
      ],
    }).compile()

    controller = module.get<AuthController>(AuthController)
  })

  it('should be defined', () => {
    expect(controller).toBeDefined()
  })

  describe('login', () => {
    it('should create a cookie and return access token after successfull login', async () => {
      const email = 'test@test.com'
      const password = '12341234'

      const response = await controller.login(
        { email, password },
        fakeRes as unknown as Response,
      )

      expect(response.token).toBe('access-token')
      expect(fakeAuthService.login).toHaveBeenCalledWith(email, password)
      expect(fakeRes.cookie).toHaveBeenCalledWith(
        REFRESH_TOKEN,
        loginFakeResponse.refreshToken,
        {
          signed: true,
          httpOnly: true,
          secure: fakeConfig.getOrThrow(),
          sameSite: 'lax',
          maxAge: REFRESH_DURATION,
          path: REFRESH_TOKEN_PATH,
        },
      )
    })

    it('should throw an exception if the login is failed', async () => {
      fakeAuthService.login.mockResolvedValue(null)

      await expect(
        controller.login(
          { email: 'test@test.com', password: '12341234' },
          fakeRes as unknown as Response,
        ),
      ).rejects.toThrow(UnauthorizedException)

      expect(fakeRes.cookie).not.toHaveBeenCalled()
    })
  })

  describe('logout', () => {
    it('should clear cookies after successfull logout', async () => {
      await controller.logout(
        loginFakeResponse.refreshToken,
        fakeRes as unknown as Response,
      )

      expect(fakeAuthService.logout).toHaveBeenCalledWith(
        loginFakeResponse.refreshToken,
      )
      expect(fakeRes.clearCookie).toHaveBeenCalledWith(REFRESH_TOKEN, {
        path: REFRESH_TOKEN_PATH,
      })
    })

    it('should clear cookies and throw a bad request exception when the cookie is invalid or missing', async () => {
      await expect(
        controller.logout(
          undefined as unknown as string,
          fakeRes as unknown as Response,
        ),
      ).rejects.toThrow(BadRequestException)

      expect(fakeAuthService.logout).not.toHaveBeenCalled()
      expect(fakeRes.clearCookie).toHaveBeenCalledWith(REFRESH_TOKEN, {
        path: REFRESH_TOKEN_PATH,
      })
    })

    it('should clear cookies and throw a forbidden exception after a failed logout', async () => {
      fakeAuthService.logout.mockResolvedValue(false)

      await expect(
        controller.logout(
          loginFakeResponse.refreshToken,
          fakeRes as unknown as Response,
        ),
      ).rejects.toThrow(ForbiddenException)

      expect(fakeRes.clearCookie).toHaveBeenCalledWith(REFRESH_TOKEN, {
        path: REFRESH_TOKEN_PATH,
      })
    })
  })

  describe('refresh', () => {
    it('should create a new access token after a successfull refresh', async () => {
      const response = await controller.refresh(
        loginFakeResponse.refreshToken,
        fakeRes as unknown as Response,
      )

      expect(response).toEqual({ token: 'access-token' })
      expect(fakeAuthService.refresh).toHaveBeenCalledWith(
        loginFakeResponse.refreshToken,
      )
      expect(fakeRes.clearCookie).not.toHaveBeenCalled()
    })

    it('should clear cookies and throw a bad request exception when the cookie is invalid or missing', async () => {
      await expect(
        controller.refresh(
          undefined as unknown as string,
          fakeRes as unknown as Response,
        ),
      ).rejects.toThrow(BadRequestException)

      expect(fakeAuthService.refresh).not.toHaveBeenCalled()
      expect(fakeRes.clearCookie).toHaveBeenCalledWith(REFRESH_TOKEN, {
        path: REFRESH_TOKEN_PATH,
      })
    })

    it('should clear cookies and throw an unauthorized exception after a failed refresh', async () => {
      fakeAuthService.refresh.mockResolvedValue(undefined)

      await expect(
        controller.refresh(
          loginFakeResponse.refreshToken,
          fakeRes as unknown as Response,
        ),
      ).rejects.toThrow(UnauthorizedException)

      expect(fakeRes.clearCookie).toHaveBeenCalledWith(REFRESH_TOKEN, {
        path: REFRESH_TOKEN_PATH,
      })
    })
  })

  describe('me', () => {
    const request = { userId: getUserFakeResponse.id } as RequestWithUser

    it('should return the loged in user', async () => {
      const response = await controller.me(
        request,
        fakeRes as unknown as Response,
      )

      expect(response).toEqual(getUserFakeResponse)

      expect(fakeUserService.getUser).toHaveBeenCalledWith(request.userId)
      expect(fakeRes.clearCookie).not.toHaveBeenCalled()
    })

    it('should clear cookies and throw an unauthorized exception if the user does not exist', async () => {
      fakeUserService.getUser.mockResolvedValue(undefined)

      await expect(
        controller.me(request, fakeRes as unknown as Response),
      ).rejects.toThrow(UnauthorizedException)

      expect(fakeRes.clearCookie).toHaveBeenCalledWith(REFRESH_TOKEN, {
        path: REFRESH_TOKEN_PATH,
      })
    })
  })
})
