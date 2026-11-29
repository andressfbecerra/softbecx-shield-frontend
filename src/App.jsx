import { useEffect } from 'react'
import {
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom'

import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import GuestRoute from './components/GuestRoute'

import PanelPage from './pages/PanelPage'
import AlertasPage from './pages/AlertasPage'
import ReportarIncidentePage from './pages/ReportarIncidentePage'
import SeguimientoPage from './pages/SeguimientoPage'
import LoginPage from './pages/LoginPage'
import RegistroPage from './pages/RegistroPage'
import RecuperarContrasenaPage from './pages/RecuperarContrasenaPage'
import MantenimientoPage from './pages/MantenimientoPage'

import './App.css'

function App() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      return
    }

    const identificador = decodeURIComponent(
      location.hash.substring(1)
    )

    const elemento = document.getElementById(identificador)

    if (elemento) {
      elemento.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }, [location])

  const ocultarHeader =
    location.pathname === '/login' ||
    location.pathname === '/recuperar' ||
    location.pathname === '/mantenimiento'

  return (
    <>
      {!ocultarHeader && <Header />}

      <Routes>
        {/* Rutas publicas para visitantes */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/recuperar"
            element={<RecuperarContrasenaPage />}
          />
        </Route>

        <Route
          path="/mantenimiento"
          element={<MantenimientoPage />}
        />

        {/* Rutas protegidas para ADMIN y CLIENTE */}
        <Route
          element={
            <ProtectedRoute
              rolesPermitidos={['ADMIN', 'CLIENTE']}
            />
          }
        >
          <Route path="/" element={<PanelPage />} />
          <Route path="/alertas" element={<AlertasPage />} />
          <Route
            path="/reportar"
            element={<ReportarIncidentePage />}
          />
          <Route
            path="/seguimiento"
            element={<SeguimientoPage />}
          />
        </Route>

        {/* Gestion de clientes exclusiva del ADMIN */}
        <Route
          element={
            <ProtectedRoute rolesPermitidos={['ADMIN']} />
          }
        >
          <Route path="/registro" element={<RegistroPage />} />
        </Route>

        {/* Rutas desconocidas */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  )
}

export default App