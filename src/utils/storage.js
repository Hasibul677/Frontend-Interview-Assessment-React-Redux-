const TOKEN_KEYS = {
  admin: 'admin-token',
  merchant: 'merchant-token',
  member: 'member-token',
}

export function writeToken(role, token) {
  const key = TOKEN_KEYS[role]
  if (key) localStorage.setItem(key, token)
  localStorage.setItem('role', role)
}

export function readToken() {
  const role = localStorage.getItem('role')
  const key = role && TOKEN_KEYS[role]
  const token = key ? localStorage.getItem(key) : null
  return { role, token }
}

export function clearToken(role) {
  const key = role && TOKEN_KEYS[role]
  if (key) localStorage.removeItem(key)
  localStorage.removeItem('role')
}
