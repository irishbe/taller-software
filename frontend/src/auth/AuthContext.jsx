import { createContext, useContext, useEffect, useState } from 'react'
import {
  cerrarSesion,
  iniciarSesion,
  obtenerUsuarioActual,
} from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    let activo = true

    async function verificarSesion() {
      try {
        const actual = await obtenerUsuarioActual()

        if (activo) {
          setUsuario(actual)
        }
      } catch {
        if (activo) {
          setUsuario(null)
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    verificarSesion()

    return () => {
      activo = false
    }
  }, [])

  async function login(username, password) {
    const usuarioIngresado = await iniciarSesion(username, password)
    setUsuario(usuarioIngresado)
    return usuarioIngresado
  }

  async function logout() {
    try {
      await cerrarSesion()
    } finally {
      setUsuario(null)
    }
  }

  return (
    <AuthContext.Provider value={{ usuario, cargando, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const contexto = useContext(AuthContext)

  if (!contexto) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider')
  }

  return contexto
}
