import { useEffect, useState } from 'react'
import Mensaje from '../components/Mensaje'
import { misCalificaciones } from '../services/cursosService'

function PaginaMisCalificaciones() {
  const [calificaciones, setCalificaciones] = useState([])
  const [mensaje, setMensaje] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    async function cargar() {
      try {
        setCalificaciones(await misCalificaciones())
      } catch (error) {
        setMensaje({ tipo: 'error', texto: error.message })
      } finally {
        setCargando(false)
      }
    }

    cargar()
  }, [])

  const promedio =
    calificaciones.length > 0
      ? (
          calificaciones.reduce((total, calificacion) => total + Number(calificacion.nota), 0) /
          calificaciones.length
        ).toFixed(2)
      : null

  return (
    <main className="principal">
      <div className="contenido">
        <div className="rejilla-principal rejilla-principal--simple">
          <section className="panel panel-lista">
            <div className="panel-encabezado">
              <div>
                <p className="panel-etiqueta">Mi expediente</p>
                <h2>Mis calificaciones</h2>
              </div>

              {promedio && (
                <div className="contador">
                  <span className="contador-numero">{promedio}</span>
                  <span className="contador-texto">promedio general</span>
                </div>
              )}
            </div>

            <p className="panel-descripcion">
              Calificaciones registradas por los docentes de tus cursos.
            </p>

            {cargando ? (
              <div className="estado-carga" role="status">
                <span className="spinner" aria-hidden="true" />
                Cargando calificaciones...
              </div>
            ) : calificaciones.length === 0 ? (
              <div className="estado-vacio">
                <h3>Aún no tienes calificaciones</h3>
                <p>Cuando un docente registre una nota aparecerá aquí.</p>
              </div>
            ) : (
              <div className="tabla-contenedor">
                <table className="tabla-estudiantes">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Curso</th>
                      <th>Nota</th>
                      <th>Registrado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calificaciones.map((calificacion) => (
                      <tr key={calificacion.id}>
                        <td>{calificacion.cursoCodigo}</td>
                        <td>{calificacion.cursoNombre}</td>
                        <td>
                          <span className="badge-semestre">{calificacion.nota}</span>
                        </td>
                        <td className="fecha">
                          {new Date(calificacion.fechaRegistro).toLocaleDateString('es-PE')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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

export default PaginaMisCalificaciones
