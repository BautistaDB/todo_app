import "./App.css";
import { useState, useEffect } from "react";
import { Formulario } from "./Form";
import { ListadoTareas } from "./ListaTareas";
import Tarea from "./Tarea.jsx";
import { crearTarea, finalizarTarea, eliminarTarea, getTareas } from "./lib";
import { usePaginacion } from "./hooks/usePaginacion.js";
import { Paginador } from "./Paginador.jsx";

/**
 * @typedef {Object} Tarea
 * @property {string} titulo
 * @property {string} descripcion - Opcional (quedaría como string vacío)
 * @property {boolean} finalizada
 * @property {Date} vencimiento
 */

export function App() {
  const [tareas, setTareas] = useState([]);
  const paginacion = usePaginacion("http://localhost:3000/tareas");
  // http://localhost:3000/tareas?_page=1&_per_page=3

  console.log(paginacion);

  useEffect(() => {
    getTareas().then(setTareas);
  }, []);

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
      />
      <Paginador {...paginacion}  />
    </div>
  );
}
