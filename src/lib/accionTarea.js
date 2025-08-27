export const TAREAS_ENDPOINT = "http://localhost:3000/tareas";

export async function crearTarea(tarea) {
  tarea.vencimiento = tarea.vencimiento.getTime();
  return fetch(TAREAS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tarea),
  });
}

export async function eliminarTarea(id) { 
  return fetch(`${TAREAS_ENDPOINT}/${id}`, {
    method: "DELETE",
  });
}

export async function finalizarTarea(id, finalizadaActual) {
  return fetch(`${TAREAS_ENDPOINT}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ finalizada: !finalizadaActual }),
  });
}
