import clsx from "clsx";
import { useEffect, useState } from "react";

export default function Tarea({
  tarea: { titulo, descripcion, finalizada, vencimiento, id },
  onFinalizar,
  onDelete,
}) {
  const setRender = useState(Symbol())[1];
  const vencimientoMilis = vencimiento.getTime();

  useEffect(() => {
    const tiempoRestante = vencimientoMilis - Date.now();
    if (tiempoRestante > 0) {
      const timeoutId = setTimeout(() => {
        setRender(Symbol());
      }, tiempoRestante);
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [vencimientoMilis, setRender]);
console.dir(vencimiento)
  return (
    <div
      className={clsx(
        "tarea",
        finalizada
          ? "finalizada"
          : vencimiento.getTime() <= Date.now() && "expirada"
      )}
      onClick={() => onFinalizar(id, finalizada)}
    >
      {titulo} <br />
      {descripcion}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(id);
        }}
      >
        X
      </button>
    </div>
  );
}
