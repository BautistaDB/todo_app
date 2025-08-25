import Tarea from "./Tarea.jsx";

export function ListadoTareas({ tareas, onFinalizar, onDelete }) {

  console.log(tareas);

  return (
    <ul>
      {tareas.map((tarea) => (
        <li key={tarea.id}>
          <Tarea tarea={tarea} onFinalizar={onFinalizar} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}
    
