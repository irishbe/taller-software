function Mensaje({ tipo = 'exito', texto, onCerrar }) {
  if (!texto) {
    return null
  }

  const esExito = tipo === 'exito'

  return (
    <div
      className={`mensaje mensaje--${esExito ? 'exito' : 'error'}`}
      role={esExito ? 'status' : 'alert'}
    >
      <span className="mensaje-icono" aria-hidden="true">
        {esExito ? '✓' : '!'}
      </span>
      <p>{texto}</p>
      <button
        type="button"
        className="mensaje-cerrar"
        onClick={onCerrar}
        aria-label="Cerrar mensaje"
      >
        ×
      </button>
    </div>
  )
}

export default Mensaje
