import "./css/App.css";
import { Formulario } from "./Form";
import { ListadoTareas } from "./ListaTareas";
import Tarea from "./Tarea.jsx";
import { crearTarea, finalizarTarea, eliminarTarea, TAREAS_ENDPOINT } from "./lib";
import { usePaginacion } from "./hooks/usePaginacion.js";
import { Paginador } from "./Paginador.jsx";
import Filtrador from "./Filtrador.jsx";

/**
 * @typedef {Object} Tarea
 * @property {string} titulo
 * @property {string} descripcion - Opcional (quedaría como string vacío)
 * @property {boolean} finalizada
 * @property {Date} vencimiento
 */


const extraSearchParams = { _sort: "vencimiento"};

export function App() {
  const { data, ...paginacion} = usePaginacion(TAREAS_ENDPOINT, { extraSearchParams });

  function actualizar(operacion) {
    return async function accionConActualizacion(...args) {
      await operacion(...args);
      paginacion.actualizar();
    };  
  }

  return (
    <div className="card">
      <Formulario onSubmit={actualizar(crearTarea)} />
      <Filtrador />
      <ListadoTareas
        tareas={data}
        onFinalizar={actualizar(finalizarTarea)}
        onDelete={actualizar(eliminarTarea)}
      />
      <Paginador {...paginacion}  />
    </div>
  );
}
