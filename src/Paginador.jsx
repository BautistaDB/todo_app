export function Paginador({ pagina, ultimaPagina, haySiguiente, hayAnterior, siguiente, anterior, irAPagina }) {
    return (
      <>
        <div className="paginador">
          
          <button onClick={anterior} disabled={!hayAnterior()}>
            Anterior
          </button>

          {Array.from({ length: ultimaPagina }, (_, i) => i + 1).map((num) => (
            <button className="numPagina"
            key={num}
            onClick={() => irAPagina(num)}
            >
              {num}
            </button>
          ))}

          <button onClick={siguiente} disabled={!haySiguiente()}>
            Siguiente
          </button>
        </div>
          Página {pagina} de {ultimaPagina}
      </>
    );
}