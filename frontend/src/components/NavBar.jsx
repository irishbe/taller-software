import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const ETIQUETAS_ROL = {
  ADMINISTRADOR: 'Administrador',
  DOCENTE: 'Docente',
  ESTUDIANTE: 'Estudiante',
}

function NavBar() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()

  async function manejarCierre() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="cabecera">
      <div className="contenido cabecera-contenido">
        <div className="marca">
          <div className="marca-logo" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="30" height="30" fill="none">
              <path d="M4 12.5 16 6l12 6.5L16 19 4 12.5Z" fill="currentColor" />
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

        <nav className="navegacion" aria-label="Secciones del sistema">
          <NavLink to="/estudiantes">Estudiantes</NavLink>
          <NavLink to="/cursos">Cursos</NavLink>
          {usuario?.rol === 'ESTUDIANTE' && (
            <NavLink to="/mis-calificaciones">Mis calificaciones</NavLink>
          )}
        </nav>

        <div className="cabecera-sesion">
          <div className="sesion-usuario">
            <span className="sesion-nombre">{usuario?.nombre}</span>
            <span className="rol-insignia">{ETIQUETAS_ROL[usuario?.rol]}</span>
          </div>
          <button
            type="button"
            className="boton boton--sesion"
            onClick={manejarCierre}
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  )
}

export default NavBar
