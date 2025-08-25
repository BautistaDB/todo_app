import "./css/Paginador.css";
import { Spinner } from "./Spinner";

export function Paginador({
  pagina,
  ultimaPagina,
  haySiguiente,
  hayAnterior,
  siguiente,
  anterior,
  irAPagina,
  pendiente,
}) {
  return (
    <>
      <div className="paginador">
        <button onClick={anterior} disabled={!hayAnterior() || pendiente}>
          Anterior
        </button>

        {pendiente ? (
          <Spinner />
        ) : (
          Array.from({ length: ultimaPagina }, (_, i) => i + 1).map((num) =>
            num === pagina ? (
              pagina
            ) : (
              <button
                className="numPagina"
                key={num}
                onClick={() => irAPagina(num)}
              >
                {num}
              </button>
            )
          )
        )}

        <button onClick={siguiente} disabled={!haySiguiente() || pendiente}>
          Siguiente
        </button>
      </div>
    </>
  );
}
