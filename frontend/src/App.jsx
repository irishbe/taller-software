import { Navigate, Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import ProtectedRoute from './auth/ProtectedRoute'
import PaginaCursos from './pages/PaginaCursos'
import PaginaEstudiantes from './pages/PaginaEstudiantes'
import PaginaLogin from './pages/PaginaLogin'
import PaginaMisCalificaciones from './pages/PaginaMisCalificaciones'
import { useAuth } from './auth/AuthContext'

function App() {
  const { usuario, cargando } = useAuth()

  if (cargando) {
    return (
      <div className="pantalla-carga" role="status">
        <span className="spinner" aria-hidden="true" />
        Verificando la sesión...
      </div>
    )
  }

  return (
    <div className="aplicacion">
      {usuario && <NavBar />}

      <Routes>
        <Route
          path="/login"
          element={usuario ? <Navigate to="/estudiantes" replace /> : <PaginaLogin />}
        />
        <Route
          path="/estudiantes"
          element={
            <ProtectedRoute>
              <PaginaEstudiantes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cursos"
          element={
            <ProtectedRoute>
              <PaginaCursos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mis-calificaciones"
          element={
            <ProtectedRoute roles={['ESTUDIANTE']}>
              <PaginaMisCalificaciones />
            </ProtectedRoute>
          }
        />
        <Route
          path="*"
          element={<Navigate to={usuario ? '/estudiantes' : '/login'} replace />}
        />
      </Routes>
    </div>
  )
}

export default App
