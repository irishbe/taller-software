import { useCallback, useEffect, useReducer } from 'react'
import {
  ACCIONES,
  ESTADO_INICIAL,
  estudiantesReducer,
} from '../reducers/estudiantesReducer'
import {
  actualizarEstudiante,
  crearEstudiante,
  eliminarEstudiante,
  listarEstudiantes,
} from '../services/estudiantesService'

export function useEstudiantes() {
  const [estado, dispatch] = useReducer(estudiantesReducer, ESTADO_INICIAL)

  const cargarEstudiantes = useCallback(async () => {
    dispatch({ type: ACCIONES.SOLICITUD_INICIADA })

    try {
      const datos = await listarEstudiantes()
      dispatch({ type: ACCIONES.ESTUDIANTES_CARGADOS, payload: datos })
      return true
    } catch (error) {
      dispatch({ type: ACCIONES.ERROR, payload: error.message })
      return false
    }
  }, [])

  useEffect(() => {
    cargarEstudiantes()
  }, [cargarEstudiantes])

  const registrarEstudiante = async (datos) => {
    try {
      const creado = await crearEstudiante(datos)
      dispatch({ type: ACCIONES.ESTUDIANTE_AGREGADO, payload: creado })
      return true
    } catch (error) {
      dispatch({ type: ACCIONES.ERROR, payload: error.message })
      return false
    }
  }

  const actualizar = async (id, datos) => {
    try {
      const actualizado = await actualizarEstudiante(id, datos)
      dispatch({ type: ACCIONES.ESTUDIANTE_ACTUALIZADO, payload: actualizado })
      return true
    } catch (error) {
      dispatch({ type: ACCIONES.ERROR, payload: error.message })
      return false
    }
  }

  const eliminar = async (id) => {
    try {
      await eliminarEstudiante(id)
      dispatch({ type: ACCIONES.ESTUDIANTE_ELIMINADO, payload: id })
      return true
    } catch (error) {
      dispatch({ type: ACCIONES.ERROR, payload: error.message })
      return false
    }
  }

  const cerrarMensaje = () => dispatch({ type: ACCIONES.MENSAJE_CERRADO })

  return {
    estudiantes: estado.estudiantes,
    cargando: estado.cargando,
    error: estado.error,
    mensaje: estado.mensaje,
    estadoApi: estado.estadoApi,
    cargarEstudiantes,
    registrarEstudiante,
    actualizarEstudiante: actualizar,
    eliminarEstudiante: eliminar,
    cerrarMensaje,
  }
}
