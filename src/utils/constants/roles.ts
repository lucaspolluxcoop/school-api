const school_id = '1c0b3b0e-bf00-4078-a9b1-08f8b60e04b9'
const school_test_id = '833a4faf-ea36-4fb8-af6d-141d81752af2'
const is_system = true

export const roleSeedData = [
  {
    code: 'admin',
    name: 'Administradores',
    is_system,
    school_id,
  },
  {
    code: 'principal',
    name: 'Dirección',
    is_system,
    school_id,
  },
  {
    code: 'secretary',
    name: 'Secretarios',
    is_system,
    school_id,
  },
  {
    code: 'teacher',
    name: 'Maestros',
    is_system,
    school_id,
  },
  {
    code: 'admin',
    name: 'Administradores',
    is_system,
    school_id: school_test_id,
  },
  {
    code: 'principal',
    name: 'Dirección',
    is_system,
    school_id: school_test_id,
  },
  {
    code: 'secretary',
    name: 'Secretarios',
    is_system,
    school_id: school_test_id,
  },
  {
    code: 'teacher',
    name: 'Maestros',
    is_system,
    school_id: school_test_id,
  },
]
