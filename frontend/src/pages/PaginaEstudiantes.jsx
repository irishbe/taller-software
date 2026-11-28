import { useMemo, useRef, useState } from 'react'
import Buscador from '../components/Buscador'
import Contador from '../components/Contador'
import EstudianteForm from '../components/EstudianteForm'
import EstudianteLista from '../components/EstudianteLista'
import Mensaje from '../components/Mensaje'
import { useAuth } from '../auth/AuthContext'
import { useEstudiantes } from '../hooks/useEstudiantes'

function PaginaEstudiantes() {
  const { usuario } = useAuth()
  const {
    estudiantes,
    cargando,
    mensaje,
    registrarEstudiante,
    actualizarEstudiante,
    eliminarEstudiante,
    cerrarMensaje,
  } = useEstudiantes()

  const [busqueda, setBusqueda] = useState('')
  const [estudianteEditando, setEstudianteEditando] = useState(null)
  const [eliminandoId, setEliminandoId] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const formularioRef = useRef(null)

  const esAdministrador = usuario?.rol === 'ADMINISTRADOR'

  async function guardarEstudiante(datos) {
    setGuardando(true)

    try {
      if (estudianteEditando) {
        const actualizado = await actualizarEstudiante(estudianteEditando.id, datos)

        if (actualizado) {
          setEstudianteEditando(null)
        }

        return actualizado
      }

      return await registrarEstudiante(datos)
    } finally {
      setGuardando(false)
    }
  }

  function editarEstudiante(estudiante) {
    setEstudianteEditando(estudiante)
    formularioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function cancelarEdicion() {
    setEstudianteEditando(null)
  }

  async function eliminarEstudianteConfirmado(estudiante) {
    const confirmado = window.confirm(
      `¿Eliminar a ${estudiante.nombre} ${estudiante.apellido}? Esta acción no se puede deshacer.`,
    )

    if (!confirmado) {
      return
    }

    setEliminandoId(estudiante.id)

    try {
      const eliminado = await eliminarEstudiante(estudiante.id)

      if (eliminado && estudianteEditando?.id === estudiante.id) {
        setEstudianteEditando(null)
      }
    } finally {
      setEliminandoId(null)
    }
  }

  const busquedaActiva = busqueda.trim().length > 0

  const estudiantesFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase()

    if (!termino) {
      return estudiantes
    }

    return estudiantes.filter((estudiante) =>
      `${estudiante.nombre} ${estudiante.apellido}`.toLowerCase().includes(termino),
    )
  }, [estudiantes, busqueda])

  return (
    <main className="principal">
      <div className="contenido">
        {!esAdministrador && (
          <p className="aviso-lectura">
            Estás conectado como <strong>{usuario?.rol}</strong>: puedes consultar el
            listado, pero solo el administrador puede registrar, modificar o eliminar
            estudiantes.
          </p>
        )}

        <div className={`rejilla-principal ${esAdministrador ? '' : 'rejilla-principal--simple'}`}>
          {esAdministrador && (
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
          )}

          <section className="panel panel-lista">
            <div className="panel-encabezado">
              <div>
                <p className="panel-etiqueta">Base de datos</p>
                <h2>Estudiantes registrados</h2>
              </div>

              <span className="estado-api estado-api--conectada">
                <span className="punto" aria-hidden="true" />
                Sesión activa
              </span>
            </div>

            <p className="panel-descripcion">
              Información guardada en PostgreSQL y consultada mediante la API
              REST.
            </p>

            <div className="barra-lista">
              <Buscador valor={busqueda} onCambiar={setBusqueda} />

              <Contador
                total={estudiantes.length}
                resultados={estudiantesFiltrados.length}
                hayBusqueda={busquedaActiva}
              />
            </div>

            <EstudianteLista
              estudiantes={estudiantesFiltrados}
              cargando={cargando}
              eliminandoId={eliminandoId}
              busqueda={busqueda}
              mostrarAcciones={esAdministrador}
              onEditar={editarEstudiante}
              onEliminar={eliminarEstudianteConfirmado}
            />
          </section>
        </div>
      </div>

      <Mensaje
        tipo={mensaje?.tipo}
        texto={mensaje?.texto}
        onCerrar={cerrarMensaje}
      />
    </main>
  )
}

export default PaginaEstudiantes
