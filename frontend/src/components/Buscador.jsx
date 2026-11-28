function Buscador({ valor, onCambiar }) {
  return (
    <div className="buscador-campo">
      <svg
        className="buscador-icono"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="m20 20-3.2-3.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <input
        type="search"
        value={valor}
        onChange={(evento) => onCambiar(evento.target.value)}
        placeholder="Buscar estudiante por nombre..."
        aria-label="Buscar estudiante por nombre"
      />

      {valor && (
        <button
          type="button"
          className="buscador-limpiar"
          onClick={() => onCambiar('')}
          aria-label="Limpiar la búsqueda"
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Buscador
