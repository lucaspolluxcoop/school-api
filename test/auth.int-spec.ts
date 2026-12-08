import { Test, TestingModule } from '@nestjs/testing'
import { INestApplication } from '@nestjs/common'
import request from 'supertest'
import { App } from 'supertest/types'
import { NodePgDatabase } from 'drizzle-orm/node-postgres'
import { AppModule } from '../src/app.module'
import { DATABASE_CONN } from '../src/utils/constants/database'
import { users } from '../src/schema/public'
import { UsersService } from '../src/users/users.service'

describe('Auth (Integration)', () => {
  const credentials = { email: 'int@test.com', password: '12341234' }
  let app: INestApplication<App>

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile()

    const db: NodePgDatabase = moduleFixture.get(DATABASE_CONN)
    await db.delete(users)
    await moduleFixture
      .get(UsersService)
      .createUser(credentials.email, credentials.password)

    app = moduleFixture.createNestApplication()
    await app.init()
  })

  afterEach(async () => {
    await app.close()
  })

  it('POST /auth/login returns a token and sets a signed cookie', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send(credentials)

    expect(response.status).toBe(201)
    expect(response.body).toEqual({ token: expect.any(String) })

    const cookie = response.headers['set-cookie'][0]
    expect(cookie).toContain('refreshToken=s%3A')
    expect(cookie).toContain('HttpOnly')
    expect(cookie).toContain('Path=/auth')
  })

  it('refresh works until logout revokes it', async () => {
    const server = app.getHttpServer()
    const login = await request(server).post('/auth/login').send(credentials)
    const header = login.headers['set-cookie'][0]
    const cookie = header.split(';')[0]

    const refresh = await request(server)
      .post('/auth/refresh')
      .set('Cookie', cookie)
    expect(refresh.status).toBe(201)

    const logout = await request(server)
      .post('/auth/logout')
      .set('Cookie', cookie)
    expect(logout.status).toBe(204)

    const again = await request(server)
      .post('/auth/refresh')
      .set('Cookie', cookie)
    expect(again.status).toBe(401)
  })

  it('GET /auth/me requires a valid token', async () => {
    const server = app.getHttpServer()
    const login = await request(server).post('/auth/login').send(credentials)
    const { token } = login.body as { token: string }

    const ok = await request(server)
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`)
    expect(ok.status).toBe(200)
    expect(ok.body).toEqual({
      id: expect.any(String),
      email: credentials.email,
    })

    const missing = await request(server).get('/auth/me')
    expect(missing.status).toBe(401)

    const invalid = await request(server)
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}x`)
    expect(invalid.status).toBe(401)
  })
})
