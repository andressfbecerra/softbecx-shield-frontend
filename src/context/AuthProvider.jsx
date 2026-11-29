import { useEffect, useState } from 'react'
import AuthContext from './AuthContext'
import api from '../services/api'
import {
  establecerToken,
  obtenerToken,
  limpiarToken
} from '../services/authSession'

function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [expiraEn, setExpiraEn] = useState(null)

  async function login(correo, password) {
    const respuesta = await api.post('/auth/login', {
      correo,
      password
    })

    const {
      accessToken,
      expiresIn,
      usuario: datosUsuario
    } = respuesta.data

    if (
      !accessToken ||
      !datosUsuario ||
      !Number.isFinite(Number(expiresIn)) ||
      Number(expiresIn) <= 0
    ) {
      throw new Error('La respuesta de autenticacion no es valida.')
    }

    establecerToken(accessToken)
    setUsuario(datosUsuario)

    setExpiraEn(
      Date.now() + Number(expiresIn) * 1000
    )

    return datosUsuario
  }

  function logout() {
    limpiarToken()
    setUsuario(null)
    setExpiraEn(null)
  }

  // Cierre automatico cuando vence el JWT.
  useEffect(() => {
    if (!expiraEn) {
      return
    }

    const tiempoRestante = expiraEn - Date.now()

    if (tiempoRestante <= 0) {
      logout()
      return
    }

    const temporizador = setTimeout(() => {
      logout()
    }, tiempoRestante)

    return () => clearTimeout(temporizador)
  }, [expiraEn])

  // Gestion global de respuestas HTTP 401.
  useEffect(() => {
    const interceptorId = api.interceptors.response.use(
      (respuesta) => respuesta,
      (error) => {
        const esLogin =
          error.config?.url?.includes('/auth/login')

        const existeToken = Boolean(obtenerToken())

        if (
          error.response?.status === 401 &&
          !esLogin &&
          existeToken
        ) {
          logout()
        }

        return Promise.reject(error)
      }
    )

    return () => {
      api.interceptors.response.eject(interceptorId)
    }
  }, [])

  const valor = {
    usuario,
    rol: usuario?.rol ?? null,
    isAuthenticated: Boolean(usuario),
    login,
    logout
  }

  return (
    <AuthContext.Provider value={valor}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider