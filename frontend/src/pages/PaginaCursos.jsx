import { useEffect, useState } from 'react'
import Mensaje from '../components/Mensaje'
import { useAuth } from '../auth/AuthContext'
import {
  crearCurso,
  listarCalificaciones,
  listarCursos,
  registrarCalificacion,
} from '../services/cursosService'
import { listarEstudiantes } from '../services/estudiantesService'

function PaginaCursos() {
  const { usuario } = useAuth()

  const [cursos, setCursos] = useState([])
  const [estudiantes, setEstudiantes] = useState([])
  const [calificaciones, setCalificaciones] = useState([])
  const [mensaje, setMensaje] = useState(null)
  const [cargando, setCargando] = useState(true)

  const [cursoForm, setCursoForm] = useState({
    codigo: '',
    nombre: '',
    creditos: '',
    semestre: '',
    docenteUsername: '',
  })

  const [notaForm, setNotaForm] = useState({ cursoId: '', estudianteId: '', nota: '' })

  const esAdministrador = usuario?.rol === 'ADMINISTRADOR'
  const esDocente = usuario?.rol === 'DOCENTE'

  useEffect(() => {
    async function cargar() {
      try {
        const listaCursos = await listarCursos()
        setCursos(listaCursos)

        if (esAdministrador || esDocente) {
          setEstudiantes(await listarEstudiantes())
        }
      } catch (error) {
        setMensaje({ tipo: 'error', texto: error.message })
      } finally {
        setCargando(false)
      }
    }

    cargar()
  }, [esAdministrador, esDocente])

  async function verCalificaciones(cursoId) {
    try {
      setCalificaciones(await listarCalificaciones(cursoId))
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message })
    }
  }

  async function guardarCurso(event) {
    event.preventDefault()
    setMensaje(null)

    try {
      const creado = await crearCurso({
        codigo: cursoForm.codigo.trim(),
        nombre: cursoForm.nombre.trim(),
        creditos: Number(cursoForm.creditos),
        semestre: Number(cursoForm.semestre),
        docenteUsername: cursoForm.docenteUsername.trim() || null,
      })

      setCursos((anteriores) => [...anteriores, creado].sort((a, b) => a.nombre.localeCompare(b.nombre)))
      setCursoForm({ codigo: '', nombre: '', creditos: '', semestre: '', docenteUsername: '' })
      setMensaje({ tipo: 'exito', texto: `Curso ${creado.codigo} registrado correctamente.` })
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message })
    }
  }

  async function guardarNota(event) {
    event.preventDefault()
    setMensaje(null)

    try {
      const registrada = await registrarCalificacion(notaForm.cursoId, {
        estudianteId: Number(notaForm.estudianteId),
        nota: Number(notaForm.nota),
      })

      setCalificaciones((anteriores) => [registrada, ...anteriores])
      setNotaForm({ cursoId: '', estudianteId: '', nota: '' })
      setMensaje({
        tipo: 'exito',
        texto: `Calificación registrada en ${registrada.cursoCodigo}.`,
      })
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message })
    }
  }

  return (
    <main className="principal">
      <div className="contenido">
        <div className="rejilla-principal rejilla-principal--simple">
          {esAdministrador && (
            <section className="panel">
              <div className="panel-encabezado">
                <div>
                  <p className="panel-etiqueta">Nuevo registro</p>
                  <h2>Registrar curso</h2>
                </div>
              </div>
              <p className="panel-descripcion">
                Solo el administrador puede crear cursos y asignar su docente.
              </p>

              <form className="formulario" onSubmit={guardarCurso} noValidate>
                <div className="fila-campos">
                  <div className="campo">
                    <label htmlFor="codigo">Código</label>
                    <input
                      id="codigo"
                      type="text"
                      value={cursoForm.codigo}
                      onChange={(e) => setCursoForm({ ...cursoForm, codigo: e.target.value })}
                      placeholder="Ej. CS-101"
                    />
                  </div>

                  <div className="campo">
                    <label htmlFor="nombre">Nombre</label>
                    <input
                      id="nombre"
                      type="text"
                      value={cursoForm.nombre}
                      onChange={(e) => setCursoForm({ ...cursoForm, nombre: e.target.value })}
                      placeholder="Ej. Programación I"
                    />
                  </div>
                </div>

                <div className="fila-campos">
                  <div className="campo">
                    <label htmlFor="creditos">Créditos</label>
                    <input
                      id="creditos"
                      type="number"
                      min="1"
                      value={cursoForm.creditos}
                      onChange={(e) => setCursoForm({ ...cursoForm, creditos: e.target.value })}
                      placeholder="Ej. 6"
                    />
                  </div>

                  <div className="campo">
                    <label htmlFor="semestre">Semestre</label>
                    <input
                      id="semestre"
                      type="number"
                      min="1"
                      value={cursoForm.semestre}
                      onChange={(e) => setCursoForm({ ...cursoForm, semestre: e.target.value })}
                      placeholder="Ej. 1"
                    />
                  </div>
                </div>

                <div className="campo">
                  <label htmlFor="docente">Docente (usuario)</label>
                  <input
                    id="docente"
                    type="text"
                    value={cursoForm.docenteUsername}
                    onChange={(e) => setCursoForm({ ...cursoForm, docenteUsername: e.target.value })}
                    placeholder="Ej. docente"
                  />
                </div>

                <button type="submit" className="boton boton--primario">
                  Registrar curso
                </button>
              </form>
            </section>
          )}

          {esDocente && (
            <section className="panel">
              <div className="panel-encabezado">
                <div>
                  <p className="panel-etiqueta">Docencia</p>
                  <h2>Registrar calificación</h2>
                </div>
              </div>
              <p className="panel-descripcion">
                Solo puedes registrar calificaciones en los cursos que dictas.
              </p>

              <form className="formulario" onSubmit={guardarNota} noValidate>
                <div className="campo">
                  <label htmlFor="cursoId">Curso</label>
                  <select
                    id="cursoId"
                    value={notaForm.cursoId}
                    onChange={(e) => setNotaForm({ ...notaForm, cursoId: e.target.value })}
                  >
                    <option value="">Selecciona un curso</option>
                    {cursos.map((curso) => (
                      <option key={curso.id} value={curso.id}>
                        {curso.codigo} - {curso.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="campo">
                  <label htmlFor="estudianteId">Estudiante</label>
                  <select
                    id="estudianteId"
                    value={notaForm.estudianteId}
                    onChange={(e) => setNotaForm({ ...notaForm, estudianteId: e.target.value })}
                  >
                    <option value="">Selecciona un estudiante</option>
                    {estudiantes.map((estudiante) => (
                      <option key={estudiante.id} value={estudiante.id}>
                        {estudiante.nombre} {estudiante.apellido} ({estudiante.documento})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="campo">
                  <label htmlFor="nota">Nota</label>
                  <input
                    id="nota"
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    value={notaForm.nota}
                    onChange={(e) => setNotaForm({ ...notaForm, nota: e.target.value })}
                    placeholder="Ej. 85"
                  />
                </div>

                <button type="submit" className="boton boton--primario">
                  Registrar calificación
                </button>
              </form>
            </section>
          )}

          <section className="panel panel-lista">
            <div className="panel-encabezado">
              <div>
                <p className="panel-etiqueta">Plan de estudios</p>
                <h2>Cursos</h2>
              </div>
            </div>

            <p className="panel-descripcion">
              Cursos de la universidad y el docente responsable de cada uno.
            </p>

            {cargando ? (
              <div className="estado-carga" role="status">
                <span className="spinner" aria-hidden="true" />
                Cargando cursos...
              </div>
            ) : (
              <div className="tabla-contenedor">
                <table className="tabla-estudiantes">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Curso</th>
                      <th>Créditos</th>
                      <th>Semestre</th>
                      <th>Docente</th>
                      <th aria-label="Acciones" />
                    </tr>
                  </thead>
                  <tbody>
                    {cursos.map((curso) => (
                      <tr key={curso.id}>
                        <td>{curso.codigo}</td>
                        <td>{curso.nombre}</td>
                        <td>{curso.creditos}</td>
                        <td>{curso.semestre}°</td>
                        <td>{curso.docente}</td>
                        <td>
                          <div className="acciones-tabla">
                            <button
                              type="button"
                              className="boton-tabla boton-tabla--editar"
                              onClick={() => verCalificaciones(curso.id)}
                            >
                              Calificaciones
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {calificaciones.length > 0 && (
              <>
                <p className="panel-etiqueta" style={{ marginTop: '24px' }}>
                  Calificaciones del curso
                </p>
                <div className="tabla-contenedor">
                  <table className="tabla-estudiantes">
                    <thead>
                      <tr>
                        <th>Estudiante</th>
                        <th>Documento</th>
                        <th>Nota</th>
                      </tr>
                    </thead>
                    <tbody>
                      {calificaciones.map((calificacion) => (
                        <tr key={calificacion.id}>
                          <td>{calificacion.estudianteNombre}</td>
                          <td>{calificacion.estudianteDocumento}</td>
                          <td>
                            <span className="badge-semestre">{calificacion.nota}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>
        </div>
      </div>

      <Mensaje
        tipo={mensaje?.tipo}
        texto={mensaje?.texto}
        onCerrar={() => setMensaje(null)}
      />
    </main>
  )
}

export default PaginaCursos
