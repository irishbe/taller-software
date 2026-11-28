const API_AUTH = import.meta.env.VITE_API_AUTH_URL ?? 'http://localhost:8080/api/auth'

async function leerRespuesta(response) {
  if (response.status === 204) {
    return null
  }

  const tipoContenido = response.headers.get('content-type') ?? ''
  const datos = tipoContenido.includes('application/json')
    ? await response.json()
    : null

  if (!response.ok) {
    throw new Error(datos?.message ?? 'No se pudo completar la operación.')
  }

  return datos
}

export async function iniciarSesion(username, password) {
  const response = await fetch(`${API_AUTH}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ username, password }),
  })

  return leerRespuesta(response)
}

export async function obtenerUsuarioActual() {
  const response = await fetch(`${API_AUTH}/me`, {
    credentials: 'include',
  })

  if (response.status === 401) {
    return null
  }

  return leerRespuesta(response)
}

export async function cerrarSesion() {
  const response = await fetch(`${API_AUTH}/logout`, {
    method: 'POST',
    credentials: 'include',
  })

  return leerRespuesta(response)
}
