import clsx from "clsx";
import { useEffect } from "react";
 
export function ListadoTareas({ tareas, onFinalizar, onDelete, marcarComoVencida }) {

  useEffect(() => {
    const ahora = Date.now();
    const timeouts = [];

    tareas.forEach((tarea) => {
      const tiempoRestante = new Date(tarea.vencimiento) - ahora;

      if (tiempoRestante > 0) {
        const timeoutId = setTimeout(() => {
          marcarComoVencida(tarea.id);
        }, tiempoRestante);

        timeouts.push(timeoutId);
      }
    });

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [tareas, marcarComoVencida]);

  console.log(tareas);

  return (
    <>
      <ul>
        {tareas.map((tarea) => (
          <li className={clsx("tarea", tarea.finalizada ? "finalizada" : tarea.vencimiento.getTime() <= Date.now() && "expirada")} 
          key={tarea.id} onClick={() => onFinalizar(tarea.id, tarea.finalizada)}>
            {tarea.titulo} <br />
            {tarea.descripcion}
            <button onClick={(e) => {e.stopPropagation(); onDelete(tarea.id)}}>X</button>
          </li>
        ))}
      </ul>
    </>
  );
}
