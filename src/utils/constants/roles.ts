import { UUID_ESCUELA_TEST, UUID_JARDIN_TEST } from './schools'

const school_id = UUID_JARDIN_TEST
const school_test_id = UUID_ESCUELA_TEST

const is_system = true

export const ADMIN_ROLE = 'admin'
export const PRINCIPAL_ROLE = 'principal'
export const SECRETARY_ROLE = 'secretary'
export const TEACHER_ROLE = 'teacher'

export const roleSeedData = [
  {
    code: ADMIN_ROLE,
    name: 'Administradores',
    is_system,
    school_id,
  },
  {
    code: PRINCIPAL_ROLE,
    name: 'Dirección',
    is_system,
    school_id,
  },
  {
    code: SECRETARY_ROLE,
    name: 'Secretarios',
    is_system,
    school_id,
  },
  {
    code: TEACHER_ROLE,
    name: 'Maestros',
    is_system,
    school_id,
  },
  {
    code: ADMIN_ROLE,
    name: 'Administradores',
    is_system,
    school_id: school_test_id,
  },
  {
    code: PRINCIPAL_ROLE,
    name: 'Dirección',
    is_system,
    school_id: school_test_id,
  },
  {
    code: SECRETARY_ROLE,
    name: 'Secretarios',
    is_system,
    school_id: school_test_id,
  },
  {
    code: TEACHER_ROLE,
    name: 'Maestros',
    is_system,
    school_id: school_test_id,
  },
]
