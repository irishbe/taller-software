export const ACCIONES = {
  SOLICITUD_INICIADA: 'SOLICITUD_INICIADA',
  ESTUDIANTES_CARGADOS: 'ESTUDIANTES_CARGADOS',
  ESTUDIANTE_AGREGADO: 'ESTUDIANTE_AGREGADO',
  ESTUDIANTE_ACTUALIZADO: 'ESTUDIANTE_ACTUALIZADO',
  ESTUDIANTE_ELIMINADO: 'ESTUDIANTE_ELIMINADO',
  ERROR: 'ERROR',
  MENSAJE_CERRADO: 'MENSAJE_CERRADO',
}

export const ESTADO_INICIAL = {
  estudiantes: [],
  cargando: true,
  error: null,
  mensaje: null,
  estadoApi: 'cargando',
}

export function ordenarPorApellido(estudiantes) {
  return [...estudiantes].sort(
    (a, b) =>
      a.apellido.localeCompare(b.apellido, 'es') ||
      a.nombre.localeCompare(b.nombre, 'es'),
  )
}

export function estudiantesReducer(estado, accion) {
  switch (accion.type) {
    case ACCIONES.SOLICITUD_INICIADA:
      return { ...estado, cargando: true, estadoApi: 'cargando', error: null }

    case ACCIONES.ESTUDIANTES_CARGADOS:
      return {
        ...estado,
        estudiantes: accion.payload,
        cargando: false,
        estadoApi: 'conectada',
        error: null,
      }

    case ACCIONES.ESTUDIANTE_AGREGADO:
      return {
        ...estado,
        estudiantes: ordenarPorApellido([...estado.estudiantes, accion.payload]),
        cargando: false,
        mensaje: {
          tipo: 'exito',
          texto: 'Estudiante registrado correctamente.',
        },
      }

    case ACCIONES.ESTUDIANTE_ACTUALIZADO:
      return {
        ...estado,
        estudiantes: ordenarPorApellido(
          estado.estudiantes.map((estudiante) =>
            estudiante.id === accion.payload.id ? accion.payload : estudiante,
          ),
        ),
        cargando: false,
        mensaje: {
          tipo: 'exito',
          texto: 'Estudiante actualizado correctamente.',
        },
      }

    case ACCIONES.ESTUDIANTE_ELIMINADO:
      return {
        ...estado,
        estudiantes: estado.estudiantes.filter(
          (estudiante) => estudiante.id !== accion.payload,
        ),
        cargando: false,
        mensaje: {
          tipo: 'exito',
          texto: 'Estudiante eliminado correctamente.',
        },
      }

    case ACCIONES.ERROR:
      return {
        ...estado,
        cargando: false,
        estadoApi: 'error',
        error: accion.payload,
        mensaje: { tipo: 'error', texto: accion.payload },
      }

    case ACCIONES.MENSAJE_CERRADO:
      return { ...estado, mensaje: null }

    default:
      return estado
  }
}
