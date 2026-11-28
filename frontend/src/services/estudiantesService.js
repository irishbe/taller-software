const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api/estudiantes'

async function leerRespuesta(response) {
  if (response.status === 204) {
    return null
  }

  const tipoContenido = response.headers.get('content-type') ?? ''
  const datos = tipoContenido.includes('application/json')
    ? await response.json()
    : null

  if (!response.ok) {
    if (datos?.errores && typeof datos.errores === 'object') {
      throw new Error(Object.values(datos.errores).join(' '))
    }

    throw new Error(
      datos?.message ?? `No se pudo completar la operación (HTTP ${response.status}).`,
    )
  }

  return datos
}

async function solicitar(url, opciones = {}) {
  let response

  try {
    response = await fetch(url, {
      ...opciones,
      credentials: 'include',
    })
  } catch {
    throw new Error(
      'No se pudo conectar con el servidor. Verifica que el backend esté encendido.',
    )
  }

  return leerRespuesta(response)
}

export function listarEstudiantes() {
  return solicitar(API_URL)
}

export function crearEstudiante(estudiante) {
  return solicitar(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(estudiante),
  })
}

export function actualizarEstudiante(id, estudiante) {
  return solicitar(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(estudiante),
  })
}

export function eliminarEstudiante(id) {
  return solicitar(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
}
