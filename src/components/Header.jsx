import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Header() {
  const { usuario, rol, logout } = useAuth()
  const navigate = useNavigate()

  function cerrarSesion() {
    logout()
    navigate('/login', { replace: true })
  }

  const nombreCompleto = [usuario?.nombre, usuario?.apellido]
    .filter(Boolean)
    .join(' ')

  return (
    <header className="softbecx-header">
      <div className="header-identidad">
        <Link className="logo" to="/">
          <span>SoftBecX</span>{' '}
          <span style={{ color: '#C62828' }}>Shield</span>
        </Link>

        {usuario && (
          <span className="rol-header">
            {rol === 'ADMIN' ? 'ADMIN' : 'CLIENTE'}
          </span>
        )}
      </div>

      <nav className="menu">
        <Link to="/">INICIO</Link>
        <Link to="/alertas">ALERTAS</Link>
        <Link to="/reportar">REPORTAR INCIDENTE</Link>
        <Link to="/seguimiento">SEGUIMIENTO</Link>

        {rol === 'ADMIN' && (
          <Link to="/registro">CREAR CLIENTE</Link>
        )}

        {usuario && (
          <>
            <span className="nombre-usuario">
              {nombreCompleto}
            </span>

            <button
              type="button"
              className="boton-cerrar-sesion"
              onClick={cerrarSesion}
            >
              CERRAR SESIÓN
            </button>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header