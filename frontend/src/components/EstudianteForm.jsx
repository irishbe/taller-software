import { useEffect, useState } from 'react'

const FORMULARIO_VACIO = {
  nombre: '',
  apellido: '',
  documento: '',
  email: '',
  carrera: '',
  semestre: '',
}

function validar(datos) {
  const errores = {}

  if (!datos.nombre.trim()) {
    errores.nombre = 'Ingresa el nombre.'
  }

  if (!datos.apellido.trim()) {
    errores.apellido = 'Ingresa el apellido.'
  }

  if (!datos.documento.trim()) {
    errores.documento = 'Ingresa el documento.'
  }

  if (!datos.email.trim()) {
    errores.email = 'Ingresa el correo.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email.trim())) {
    errores.email = 'Ingresa un correo válido.'
  }

  if (!datos.carrera.trim()) {
    errores.carrera = 'Ingresa la carrera.'
  }

  const semestre = Number(datos.semestre)

  if (!datos.semestre || Number.isNaN(semestre) || semestre < 1 || semestre > 20) {
    errores.semestre = 'El semestre debe estar entre 1 y 20.'
  }

  return errores
}

function EstudianteForm({ estudianteEditando, onGuardar, onCancelar, guardando }) {
  const [datos, setDatos] = useState(FORMULARIO_VACIO)
  const [errores, setErrores] = useState({})

  useEffect(() => {
    if (estudianteEditando) {
      setDatos({
        nombre: estudianteEditando.nombre,
        apellido: estudianteEditando.apellido,
        documento: estudianteEditando.documento,
        email: estudianteEditando.email,
        carrera: estudianteEditando.carrera,
        semestre: String(estudianteEditando.semestre),
      })
    } else {
      setDatos(FORMULARIO_VACIO)
    }

    setErrores({})
  }, [estudianteEditando])

  function manejarCambio(event) {
    const { name, value } = event.target

    setDatos((anteriores) => ({ ...anteriores, [name]: value }))
    setErrores((anteriores) => ({ ...anteriores, [name]: undefined }))
  }

  async function manejarEnvio(event) {
    event.preventDefault()

    const erroresEncontrados = validar(datos)

    if (Object.keys(erroresEncontrados).length > 0) {
      setErrores(erroresEncontrados)
      return
    }

    const guardado = await onGuardar({
      nombre: datos.nombre.trim(),
      apellido: datos.apellido.trim(),
      documento: datos.documento.trim(),
      email: datos.email.trim().toLowerCase(),
      carrera: datos.carrera.trim(),
      semestre: Number(datos.semestre),
    })

    if (guardado) {
      setDatos(FORMULARIO_VACIO)
      setErrores({})
    }
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio} noValidate>
      <div className="fila-campos">
        <div className="campo">
          <label htmlFor="nombre">
            Nombre <span className="obligatorio">*</span>
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            value={datos.nombre}
            onChange={manejarCambio}
            placeholder="Ej. Ana"
            autoComplete="given-name"
            aria-invalid={Boolean(errores.nombre)}
            disabled={guardando}
          />
          {errores.nombre && <span className="error-campo">{errores.nombre}</span>}
        </div>

        <div className="campo">
          <label htmlFor="apellido">
            Apellido <span className="obligatorio">*</span>
          </label>
          <input
            id="apellido"
            name="apellido"
            type="text"
            value={datos.apellido}
            onChange={manejarCambio}
            placeholder="Ej. Pérez"
            autoComplete="family-name"
            aria-invalid={Boolean(errores.apellido)}
            disabled={guardando}
          />
          {errores.apellido && <span className="error-campo">{errores.apellido}</span>}
        </div>
      </div>

      <div className="fila-campos">
        <div className="campo">
          <label htmlFor="documento">
            Documento <span className="obligatorio">*</span>
          </label>
          <input
            id="documento"
            name="documento"
            type="text"
            value={datos.documento}
            onChange={manejarCambio}
            placeholder="Ej. 12345678"
            autoComplete="off"
            aria-invalid={Boolean(errores.documento)}
            disabled={guardando}
          />
          {errores.documento && <span className="error-campo">{errores.documento}</span>}
        </div>

        <div className="campo">
          <label htmlFor="semestre">
            Semestre <span className="obligatorio">*</span>
          </label>
          <input
            id="semestre"
            name="semestre"
            type="number"
            min="1"
            max="20"
            value={datos.semestre}
            onChange={manejarCambio}
            placeholder="Ej. 5"
            aria-invalid={Boolean(errores.semestre)}
            disabled={guardando}
          />
          {errores.semestre && <span className="error-campo">{errores.semestre}</span>}
        </div>
      </div>

      <div className="campo">
        <label htmlFor="email">
          Correo electrónico <span className="obligatorio">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={datos.email}
          onChange={manejarCambio}
          placeholder="Ej. ana.perez@universidad.edu"
          autoComplete="email"
          aria-invalid={Boolean(errores.email)}
          disabled={guardando}
        />
        {errores.email && <span className="error-campo">{errores.email}</span>}
      </div>

      <div className="campo">
        <label htmlFor="carrera">
          Carrera <span className="obligatorio">*</span>
        </label>
        <input
          id="carrera"
          name="carrera"
          type="text"
          value={datos.carrera}
          onChange={manejarCambio}
          placeholder="Ej. Ingeniería de Sistemas"
          aria-invalid={Boolean(errores.carrera)}
          disabled={guardando}
        />
        {errores.carrera && <span className="error-campo">{errores.carrera}</span>}
      </div>

      <p className="ayuda-formulario">
        El documento y el correo no se pueden repetir en otro estudiante.
      </p>

      <div className="acciones-formulario">
        <button type="submit" className="boton boton--primario" disabled={guardando}>
          {guardando
            ? 'Guardando...'
            : estudianteEditando
              ? 'Actualizar estudiante'
              : 'Registrar estudiante'}
        </button>

        {estudianteEditando && (
          <button
            type="button"
            className="boton boton--secundario"
            onClick={onCancelar}
            disabled={guardando}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default EstudianteForm
