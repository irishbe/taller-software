import { Link, Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

function ProtectedRoute({ children, roles }) {
  const { usuario, cargando } = useAuth()

  if (cargando) {
    return (
      <div className="pantalla-carga" role="status">
        <span className="spinner" aria-hidden="true" />
        Verificando la sesión...
      </div>
    )
  }

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  if (roles && !roles.includes(usuario.rol)) {
    return (
      <section className="panel panel-sin-permiso">
        <p className="panel-etiqueta">Error 403</p>
        <h2>No autorizado</h2>
        <p>
          Tu rol <strong>{usuario.rol}</strong> no tiene permisos para acceder a
          esta sección. Un administrador es quien puede habilitarla.
        </p>
        <Link className="boton boton--primario boton--enlace" to="/estudiantes">
          Volver al panel
        </Link>
      </section>
    )
  }

  return children
}

export default ProtectedRoute
