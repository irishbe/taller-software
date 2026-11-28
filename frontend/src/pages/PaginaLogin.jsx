import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const USUARIOS_DE_PRUEBA = [
  { usuario: 'admin', clave: 'admin123', rol: 'Administrador' },
  { usuario: 'docente', clave: 'docente123', rol: 'Docente' },
  { usuario: 'estudiante', clave: 'estudiante123', rol: 'Estudiante' },
]

function PaginaLogin() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  async function manejarEnvio(event) {
    event.preventDefault()

    setError(null)
    setEnviando(true)

    try {
      await login(username.trim(), password)
      navigate('/estudiantes', { replace: true })
    } catch (errorLogin) {
      setError(errorLogin.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="login-fondo">
      <section className="login-tarjeta">
        <div className="login-marca">
          <div className="marca-logo marca-logo--login" aria-hidden="true">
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

        <p className="login-descripcion">
          Inicia sesión para entrar al sistema. Las sesiones se guardan en una cookie
          segura del servidor y se cierran al cerrar sesión.
        </p>

        <form className="formulario" onSubmit={manejarEnvio} noValidate>
          <div className="campo">
            <label htmlFor="username">Usuario</label>
            <input
              id="username"
              name="username"
              type="text"
              value={username}
              onChange={(evento) => setUsername(evento.target.value)}
              placeholder="Ej. admin"
              autoComplete="username"
              autoFocus
              disabled={enviando}
            />
          </div>

          <div className="campo">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(evento) => setPassword(evento.target.value)}
              placeholder="Ej. admin123"
              autoComplete="current-password"
              disabled={enviando}
            />
          </div>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="boton boton--primario" disabled={enviando}>
            {enviando ? 'Verificando...' : 'Iniciar sesión'}
          </button>
        </form>

        <div className="login-demo">
          <p className="login-demo-titulo">Usuarios de prueba</p>
          <table>
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Contraseña</th>
                <th>Rol</th>
              </tr>
            </thead>
            <tbody>
              {USUARIOS_DE_PRUEBA.map((item) => (
                <tr key={item.usuario}>
                  <td>{item.usuario}</td>
                  <td>{item.clave}</td>
                  <td>{item.rol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default PaginaLogin
