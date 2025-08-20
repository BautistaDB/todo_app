import "./App.css";
import { useState, useEffect } from "react";
import { Formulario } from "./Form";
import { ListadoTareas } from "./ListaTareas";
import { crearTarea, finalizarTarea, eliminarTarea, getTareas } from "./lib";

/**
 * @typedef {Object} Tarea
 * @property {string} titulo
 * @property {string} descripcion - Opcional (quedaría como string vacío)
 * @property {boolean} finalizada
 * @property {Date} vencimiento
 */

export function App() {
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    getTareas().then(setTareas);
  }, []);

 const marcarComoVencida = async (id) => {
  await finalizarTarea(id);
  setTareas(await getTareas());
};
  function actualizar(operacion) {
    return async function accionConActualizacion(...args) {
      await operacion(...args);
      setTareas(await getTareas());
    };
  }

  return (
    <div className="card">
      <Formulario onSubmit={actualizar(crearTarea)} />
      <ListadoTareas
        tareas={tareas}
        onFinalizar={actualizar(finalizarTarea)}
        onDelete={actualizar(eliminarTarea)}
        marcarComoVencida={marcarComoVencida}
      />
    </div>
  );
}
