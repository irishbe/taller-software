const API_URL =
  import.meta.env.VITE_API_CURSOS_URL ?? 'http://localhost:8080/api'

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

export async function listarCursos() {
  const response = await fetch(`${API_URL}/cursos`, {
    credentials: 'include',
  })

  return leerRespuesta(response)
}

export async function crearCurso(curso) {
  const response = await fetch(`${API_URL}/cursos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(curso),
  })

  return leerRespuesta(response)
}

export async function listarCalificaciones(cursoId) {
  const response = await fetch(`${API_URL}/cursos/${cursoId}/calificaciones`, {
    credentials: 'include',
  })

  return leerRespuesta(response)
}

export async function registrarCalificacion(cursoId, calificacion) {
  const response = await fetch(`${API_URL}/cursos/${cursoId}/calificaciones`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(calificacion),
  })

  return leerRespuesta(response)
}

export async function misCalificaciones() {
  const response = await fetch(`${API_URL}/calificaciones/mias`, {
    credentials: 'include',
  })

  return leerRespuesta(response)
}
