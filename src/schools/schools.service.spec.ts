import { Test, TestingModule } from '@nestjs/testing'
import { SchoolsService } from './schools.service'
import { SchoolsRepository } from './schools.repository'

describe('SchoolsService', () => {
  let service: SchoolsService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SchoolsService, { provide: SchoolsRepository, useValue: {} }],
    }).compile()

    service = module.get<SchoolsService>(SchoolsService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
