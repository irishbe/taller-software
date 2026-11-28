import { useCallback, useEffect, useRef, useState } from 'react'
import EstudianteForm from './components/EstudianteForm'
import EstudianteLista from './components/EstudianteLista'
import Mensaje from './components/Mensaje'
import {
  actualizarEstudiante,
  crearEstudiante,
  eliminarEstudiante,
  listarEstudiantes,
} from './services/estudiantesService'

const ETIQUETAS_API = {
  conectada: 'API conectada',
  error: 'Sin conexión',
  cargando: 'Conectando...',
}

function App() {
  const [estudiantes, setEstudiantes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [eliminandoId, setEliminandoId] = useState(null)
  const [estudianteEditando, setEstudianteEditando] = useState(null)
  const [mensaje, setMensaje] = useState(null)
  const [estadoApi, setEstadoApi] = useState('cargando')
  const formularioRef = useRef(null)

  const cargarEstudiantes = useCallback(async () => {
    setCargando(true)

    try {
      const datos = await listarEstudiantes()
      setEstudiantes(datos)
      setEstadoApi('conectada')
      return true
    } catch (error) {
      setEstadoApi('error')
      setMensaje({ tipo: 'error', texto: error.message })
      return false
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargarEstudiantes()
  }, [cargarEstudiantes])

  async function guardarEstudiante(datos) {
    setGuardando(true)
    setMensaje(null)

    try {
      if (estudianteEditando) {
        await actualizarEstudiante(estudianteEditando.id, datos)
        setMensaje({
          tipo: 'exito',
          texto: 'Estudiante actualizado correctamente.',
        })
        setEstudianteEditando(null)
      } else {
        await crearEstudiante(datos)
        setMensaje({
          tipo: 'exito',
          texto: 'Estudiante registrado correctamente.',
        })
      }

      await cargarEstudiantes()
      return true
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message })
      return false
    } finally {
      setGuardando(false)
    }
  }

  function editarEstudiante(estudiante) {
    setEstudianteEditando(estudiante)
    setMensaje(null)
    formularioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function cancelarEdicion() {
    setEstudianteEditando(null)
    setMensaje(null)
  }

  async function eliminarEstudianteConfirmado(estudiante) {
    const confirmado = window.confirm(
      `¿Eliminar a ${estudiante.nombre} ${estudiante.apellido}? Esta acción no se puede deshacer.`,
    )

    if (!confirmado) {
      return
    }

    setEliminandoId(estudiante.id)
    setMensaje(null)

    try {
      await eliminarEstudiante(estudiante.id)
      setMensaje({
        tipo: 'exito',
        texto: 'Estudiante eliminado correctamente.',
      })

      if (estudianteEditando?.id === estudiante.id) {
        setEstudianteEditando(null)
      }

      await cargarEstudiantes()
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message })
    } finally {
      setEliminandoId(null)
    }
  }

  return (
    <div className="aplicacion">
      <header className="cabecera">
        <div className="contenido cabecera-contenido">
          <div className="marca">
            <div className="marca-logo" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="30" height="30" fill="none">
                <path
                  d="M4 12.5 16 6l12 6.5L16 19 4 12.5Z"
                  fill="currentColor"
                />
                <path
                  d="M9 16v5.2c0 2.4 3.1 4.3 7 4.3s7-1.9 7-4.3V16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M28 12.5v7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <p className="marca-etiqueta">Sistema académico</p>
              <h1>Gestión de estudiantes</h1>
            </div>
          </div>

          <div className="cabecera-info">
            <span className="pildora">React + Spring Boot</span>
            <span className="pildora pildora--secundaria">PostgreSQL</span>
          </div>
        </div>
      </header>

      <main className="principal">
        <div className="contenido">
          <div className="rejilla-principal">
            <section className="panel panel-formulario" ref={formularioRef}>
              <div className="panel-encabezado">
                <div>
                  <p className="panel-etiqueta">
                    {estudianteEditando ? 'Editando registro' : 'Nuevo registro'}
                  </p>
                  <h2>
                    {estudianteEditando
                      ? 'Actualizar estudiante'
                      : 'Registrar estudiante'}
                  </h2>
                </div>

                {estudianteEditando && (
                  <span className="insignia">ID {estudianteEditando.id}</span>
                )}
              </div>

              <p className="panel-descripcion">
                {estudianteEditando
                  ? 'Modifica los datos y guarda los cambios. El documento y el correo deben seguir siendo únicos.'
                  : 'Completa los datos del estudiante. Los campos con * son obligatorios.'}
              </p>

              <EstudianteForm
                estudianteEditando={estudianteEditando}
                onGuardar={guardarEstudiante}
                onCancelar={cancelarEdicion}
                guardando={guardando}
              />
            </section>

            <section className="panel panel-lista">
              <div className="panel-encabezado">
                <div>
                  <p className="panel-etiqueta">Base de datos</p>
                  <h2>Estudiantes registrados</h2>
                </div>

                <span className={`estado-api estado-api--${estadoApi}`}>
                  <span className="punto" aria-hidden="true" />
                  {ETIQUETAS_API[estadoApi]}
                </span>
              </div>

              <p className="panel-descripcion">
                Información guardada en PostgreSQL y consultada mediante la API
                REST.
              </p>

              <EstudianteLista
                estudiantes={estudiantes}
                cargando={cargando}
                eliminandoId={eliminandoId}
                onEditar={editarEstudiante}
                onEliminar={eliminarEstudianteConfirmado}
              />
            </section>
          </div>
        </div>
      </main>

      <footer className="pie">
        <div className="contenido">
          <p>
            Proyecto académico · CRUD de estudiantes · React + Spring Boot +
            PostgreSQL
          </p>
        </div>
      </footer>

      <Mensaje
        tipo={mensaje?.tipo}
        texto={mensaje?.texto}
        onCerrar={() => setMensaje(null)}
      />
    </div>
  )
}

export default App
