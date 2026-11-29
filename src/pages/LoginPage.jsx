import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Login.css'

function LoginPage() {
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mostrarContrasena, setMostrarContrasena] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [tipoMensaje, setTipoMensaje] = useState('')
  const [cargando, setCargando] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  async function iniciarSesion(evento) {
    evento.preventDefault()

    const correoLimpio = correo.trim()

    if (!correoLimpio || !contrasena) {
      setMensaje('Por favor, completa todos los campos.')
      setTipoMensaje('error')
      return
    }

    try {
      setCargando(true)
      setMensaje('')
      setTipoMensaje('')

      await login(correoLimpio, contrasena)

      navigate('/', { replace: true })
    } catch (error) {
      const mensajeError =
        error.response?.data?.mensaje ||
        'No fue posible iniciar sesión. Verifica tus credenciales o intenta nuevamente.'

      setMensaje(mensajeError)
      setTipoMensaje('error')
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="login-page">
      <section className="tarjeta-login">

        <div className="marca-login" aria-label="SoftBecX Shield">
          <h2>SoftBecX</h2>
          <p>Shield</p>
        </div>

        <header className="encabezado-tarjeta">
          <p className="subtitulo">BIENVENIDO DE NUEVO</p>
          <h1>Inicia sesión</h1>
          <p className="texto-tarjeta">
            Introduce tus datos para continuar.
          </p>
        </header>

        <form className="formulario-login" onSubmit={iniciarSesion}>
          <div className="campo-login">
            <label htmlFor="correo-login">Correo electrónico</label>
            <input
              type="email"
              id="correo-login"
              name="correo"
              placeholder="usuario@empresa.com"
              autoComplete="email"
              value={correo}
              onChange={(evento) => {
                setCorreo(evento.target.value)
                setMensaje('')
                setTipoMensaje('')
              }}
              disabled={cargando}
              required
            />
          </div>

          <div className="campo-login">
            <label htmlFor="contrasena-login">Contraseña</label>

            <div className="campo-contrasena-login">
              <input
                type={mostrarContrasena ? 'text' : 'password'}
                id="contrasena-login"
                name="contrasena"
                placeholder="Ingresa tu contraseña"
                autoComplete="current-password"
                value={contrasena}
                onChange={(evento) => {
                  setContrasena(evento.target.value)
                  setMensaje('')
                  setTipoMensaje('')
                }}
                disabled={cargando}
                required
              />

              <button
                type="button"
                className="boton-ver-contrasena"
                onClick={() => setMostrarContrasena(!mostrarContrasena)}
                disabled={cargando}
                aria-label={
                  mostrarContrasena
                    ? 'Ocultar contraseña'
                    : 'Mostrar contraseña'
                }
                aria-pressed={mostrarContrasena}
              >
                {mostrarContrasena ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9.9 5.2A10.8 10.8 0 0112 5c5.5 0 9 7 9 7a14 14 0 01-3.1 3.8M6.2 6.2C3.9 7.8 3 12 3 12s3.5 7 9 7c1.2 0 2.3-.3 3.3-.8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="opciones-login">
            <span></span>

            <Link to="/recuperar" className="enlace-login">
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <button
            type="submit"
            className="boton-login"
            disabled={cargando}
          >
            {cargando ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </button>

          {mensaje && (
            <p
              className={`mensaje-login ${tipoMensaje}`}
              role="alert"
              aria-live="polite"
            >
              {mensaje}
            </p>
          )}
        </form>

        <div className="separador-login">
          <span></span>
          <p>ACCESO A LA PLATAFORMA</p>
          <span></span>
        </div>

        <Link to="/" className="volver-login">
          Volver al inicio
        </Link>

      </section>
    </main>
  )
}

export default LoginPage