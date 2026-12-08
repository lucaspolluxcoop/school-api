const actions = ['create', 'read', 'update', 'delete']

export const entities = ['users', 'roles', 'schools']

export const codes = entities.flatMap((e) => {
  return actions.map((a) => {
    return `${e}-${a}`
  })
})
