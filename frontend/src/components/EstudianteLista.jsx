const COLORES_AVATAR = [
  'avatar--azul',
  'avatar--teal',
  'avatar--violeta',
  'avatar--ambar',
  'avatar--rosa',
]

function iniciales(nombre = '', apellido = '') {
  return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase()
}

function formatearFecha(fecha) {
  if (!fecha) {
    return '—'
  }

  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(fecha))
}

function EstudianteLista({
  estudiantes,
  cargando,
  eliminandoId,
  busqueda = '',
  mostrarAcciones = true,
  onEditar,
  onEliminar,
}) {
  if (cargando && estudiantes.length === 0) {
    return (
      <div className="estado-carga" role="status">
        <span className="spinner" aria-hidden="true" />
        Cargando estudiantes...
      </div>
    )
  }

  if (estudiantes.length === 0) {
    const hayBusqueda = busqueda.trim().length > 0

    return (
      <div className="estado-vacio">
        <div className="estado-vacio-icono" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
            <path
              d="M4 19.5V6.8c0-1 .8-1.8 1.8-1.8h12.4c1 0 1.8.8 1.8 1.8v12.7M8 9h8M8 13h8M8 17h5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <h3>
          {hayBusqueda
            ? 'Ninguna coincidencia'
            : 'No hay estudiantes registrados'}
        </h3>
        <p>
          {hayBusqueda
            ? `No se encontró ningún estudiante con "${busqueda.trim()}".`
            : 'Usa el formulario para agregar el primer estudiante.'}
        </p>
      </div>
    )
  }

  return (
    <div className="tabla-contenedor">
      <table className="tabla-estudiantes">
        <thead>
          <tr>
            <th>Estudiante</th>
            <th>Documento</th>
            <th>Carrera</th>
            <th>Semestre</th>
            {mostrarAcciones && <th className="columna-acciones">Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((estudiante) => (
            <tr key={estudiante.id}>
              <td>
                <div className="estudiante-celda">
                  <span
                    className={`avatar ${
                      COLORES_AVATAR[estudiante.id % COLORES_AVATAR.length]
                    }`}
                    aria-hidden="true"
                  >
                    {iniciales(estudiante.nombre, estudiante.apellido)}
                  </span>
                  <div>
                    <strong>
                      {estudiante.nombre} {estudiante.apellido}
                    </strong>
                    <span className="texto-secundario">{estudiante.email}</span>
                    <span className="texto-fecha">
                      Registrado el {formatearFecha(estudiante.fechaRegistro)}
                    </span>
                  </div>
                </div>
              </td>
              <td>{estudiante.documento}</td>
              <td>{estudiante.carrera}</td>
              <td>
                <span className="badge-semestre">{estudiante.semestre}°</span>
              </td>
              {mostrarAcciones && (
                <td>
                  <div className="acciones-tabla">
                    <button
                      type="button"
                      className="boton-tabla boton-tabla--editar"
                      onClick={() => onEditar(estudiante)}
                      disabled={eliminandoId === estudiante.id}
                      aria-label={`Editar a ${estudiante.nombre} ${estudiante.apellido}`}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="boton-tabla boton-tabla--eliminar"
                      onClick={() => onEliminar(estudiante)}
                      disabled={eliminandoId === estudiante.id}
                      aria-label={`Eliminar a ${estudiante.nombre} ${estudiante.apellido}`}
                    >
                      {eliminandoId === estudiante.id ? 'Eliminando...' : 'Eliminar'}
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default EstudianteLista
