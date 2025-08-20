
const TAREAS_ENDPOINT = "http://localhost:3000/tareas/";

export async function getTareas() {
  const res = await fetch(TAREAS_ENDPOINT);
  const data = await res.json();
  return data.map(tarea => ({ ...tarea, vencimiento: new Date(tarea.vencimiento)}));
}

export async function crearTarea(tarea){
  tarea.id = Math.random().toString(36).substring(2, 6); 
    fetch("http://localhost:3000/tareas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tarea),
    })
  }
export async function eliminarTarea(id) {
  await fetch(`http://localhost:3000/tareas/${id}`, {
    method: "DELETE",
  });
}

export async function finalizarTarea(id, finalizadaActual) {
  await fetch(`http://localhost:3000/tareas/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
     body: JSON.stringify({ finalizada: !finalizadaActual })
  });
}
 