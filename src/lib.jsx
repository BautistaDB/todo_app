const TAREAS_ENDPOINT = "http://localhost:3000/tareas/";

export async function getTareas() {
  const res = await fetch(TAREAS_ENDPOINT);
  const data = await res.json();
  return data.map((tarea) => ({
    ...tarea,
    vencimiento: new Date(tarea.vencimiento),
  }));
}

export async function crearTarea(tarea) {
  return fetch(TAREAS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tarea),
  });
}

export async function eliminarTarea(id) { 
  return fetch(`http://localhost:3000/tareas/${id}`, {
    method: "DELETE",
  });
}

export async function finalizarTarea(id, finalizadaActual) {
  return fetch(`http://localhost:3000/tareas/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ finalizada: !finalizadaActual }),
  });
}
