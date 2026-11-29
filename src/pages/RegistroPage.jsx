import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import './Registro.css'

function RegistroPage() {
  const [datos, setDatos] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    password: ''
  })

  const [mensaje, setMensaje] = useState('')
  const [tipoMensaje, setTipoMensaje] = useState('')
  const [cargando, setCargando] = useState(false)
  const [mostrarContrasena, setMostrarContrasena] = useState(false)

  function manejarCambio(evento) {
    const { name, value } = evento.target

    setDatos((datosAnteriores) => ({
      ...datosAnteriores,
      [name]: value
    }))

    setMensaje('')
    setTipoMensaje('')
  }

  async function registrarUsuario(evento) {
    evento.preventDefault()

    if (
      !datos.nombre.trim() ||
      !datos.apellido.trim() ||
      !datos.correo.trim() ||
      !datos.password
    ) {
      setMensaje('Por favor, completa todos los campos.')
      setTipoMensaje('error')
      return
    }

    if (datos.password.length < 12) {
      setMensaje('La contraseña debe tener mínimo 12 caracteres.')
      setTipoMensaje('error')
      return
    }

    try {
      setCargando(true)
      setMensaje('')

      await api.post('/usuarios', {
        nombre: datos.nombre.trim(),
        apellido: datos.apellido.trim(),
        correo: datos.correo.trim().toLowerCase(),
        password: datos.password
      })

      setMensaje('El cliente fue creado correctamente.')
      setTipoMensaje('exito')

      setDatos({
        nombre: '',
        apellido: '',
        correo: '',
        password: ''
      })
      setMostrarContrasena(false)
    } catch (error) {
      const mensajeError =
        error.response?.data?.mensaje ||
        'No fue posible crear el cliente. Verifica los datos e intenta nuevamente.'

      setMensaje(mensajeError)
      setTipoMensaje('error')
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="registro-page">
      <section className="tarjeta-registro">
        <header className="encabezado-registro">
          <Link to="/" className="marca-registro">
            SoftBecX <span>Shield</span>
          </Link>

          <p className="subtitulo-registro">ADMINISTRACIÓN</p>

          <h1>Crear cuenta de cliente</h1>

          <p className="descripcion-registro">
            Registra un nuevo cliente para que pueda acceder a
            SoftBecX Shield.
          </p>
        </header>

        <form
          className="formulario-registro"
          onSubmit={registrarUsuario}
        >
          <div className="grupo-campos-registro">
            <div className="campo-registro">
              <label htmlFor="nombre">Nombres</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Nombres del cliente"
                autoComplete="given-name"
                maxLength={80}
                value={datos.nombre}
                onChange={manejarCambio}
                disabled={cargando}
                required
              />
            </div>

            <div className="campo-registro">
              <label htmlFor="apellido">Apellidos</label>
              <input
                type="text"
                id="apellido"
                name="apellido"
                placeholder="Apellidos del cliente"
                autoComplete="family-name"
                maxLength={80}
                value={datos.apellido}
                onChange={manejarCambio}
                disabled={cargando}
                required
              />
            </div>
          </div>

          <div className="campo-registro">
            <label htmlFor="correo">Correo electrónico</label>
            <input
              type="email"
              id="correo"
              name="correo"
              placeholder="usuario@empresa.com"
              autoComplete="email"
              maxLength={150}
              value={datos.correo}
              onChange={manejarCambio}
              disabled={cargando}
              required
            />
          </div>

          <div className="campo-registro">
            <label htmlFor="password">Contraseña inicial</label>

            <div className="campo-contrasena-registro">
              <input
                type={mostrarContrasena ? 'text' : 'password'}
                id="password"
                name="password"
                placeholder="Mínimo 12 caracteres"
                autoComplete="new-password"
                minLength={12}
                maxLength={72}
                value={datos.password}
                onChange={manejarCambio}
                disabled={cargando}
                required
              />

              <button
                type="button"
                className="boton-ver-contrasena-registro"
                onClick={() => setMostrarContrasena((valor) => !valor)}
                aria-label={
                  mostrarContrasena
                    ? 'Ocultar contraseña'
                    : 'Mostrar contraseña'
                }
                aria-pressed={mostrarContrasena}
                disabled={cargando}
              >
                {mostrarContrasena ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.5 0 9 7 9 7a15.5 15.5 0 0 1-3.1 3.8" />
                    <path d="M6.2 6.2C3.9 7.8 2 12 2 12s3.5 7 10 7a10.8 10.8 0 0 0 4.1-.8" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="boton-registro"
            disabled={cargando}
          >
            {cargando ? 'Creando cliente...' : 'Crear cliente'}
          </button>

          {mensaje && (
            <p
              className={`mensaje-registro ${tipoMensaje}`}
              role="alert"
              aria-live="polite"
            >
              {mensaje}
            </p>
          )}
        </form>

        <div className="separador-registro">
          <span></span>
          <p>GESTIÓN DE CLIENTES</p>
          <span></span>
        </div>

        <Link to="/" className="volver-inicio-registro">
          Volver al panel principal
        </Link>

        <p className="nota-registro">
          Las cuentas de clientes son creadas exclusivamente por un administrador.
        </p>
      </section>
    </main>
  )
}

export default RegistroPage
