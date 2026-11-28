function Contador({ total, resultados, hayBusqueda }) {
  return (
    <div className="contador">
      <span className="contador-numero">{hayBusqueda ? resultados : total}</span>
      <span className="contador-texto">
        {hayBusqueda ? `de ${total} estudiantes` : 'estudiantes registrados'}
      </span>
    </div>
  )
}

export default Contador
