import clsx from "clsx";
 
export function ListadoTareas({ tareas, onFinalizar, onDelete }) {
  console.log(tareas);
  return (
    <>
      <ul>
        {tareas.map((tarea) => (
          <li className={clsx("tarea", tarea.finalizada ? "finalizada" : tarea.vencimiento.getTime() <= Date.now() && "expirada")} 
          key={tarea.id} onClick={() => onFinalizar(tarea.id, tarea.finalizada)}>
            {tarea.titulo} <br />
            {tarea.descripcion}
            <button onClick={() => onDelete(tarea.id)}>X</button>
          </li>
        ))}
      </ul>
    </>
  );
}
