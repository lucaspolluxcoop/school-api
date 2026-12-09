const school_id = '1c0b3b0e-bf00-4078-a9b1-08f8b60e04b9'
const school_test_id = '833a4faf-ea36-4fb8-af6d-141d81752af2'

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
