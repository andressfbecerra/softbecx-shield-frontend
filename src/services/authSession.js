let accessToken = null

export function establecerToken(token) {
  accessToken = token
}

export function obtenerToken() {
  return accessToken
}

export function limpiarToken() {
  accessToken = null
}
