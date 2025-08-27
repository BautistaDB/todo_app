import "./css/App.css";
import { Formulario } from "./Form";
import { ListadoTareas } from "./ListaTareas";
import Tarea from "./Tarea.jsx";
import {
  crearTarea,
  finalizarTarea,
  eliminarTarea,
  TAREAS_ENDPOINT,
} from "./lib/accionTarea.js";
import { usePaginacion } from "./hooks/usePaginacion.js";
import { Paginador } from "./Paginador.jsx";
import Filtrador from "./Filtrador.jsx";
import { useMemo } from "react";
import { useState } from "react";

/**
 * @typedef {Object} Tarea
 * @property {string} titulo
 * @property {string} descripcion - Opcional (quedaría como string vacío)
 * @property {boolean} finalizada
 * @property {Date} vencimiento
 */

export function App() {
  const [filtro, setFiltro] = useState("todas");
  const extraSearchParams = useMemo(() => {
    return {
    _sort: "vencimiento",
   ...(filtro === "finalizadas" ? { finalizada: true } :
       filtro === "incompleta" ? { finalizada: false } :
       filtro === "vencidas" ? {finalizada: false, vencimiento_lte: Date.now() } :
       {/**todas*/}) 
  };
  }, [filtro]);

  const { data, ...paginacion } = usePaginacion(TAREAS_ENDPOINT, {
    extraSearchParams,
  });

  function actualizar(operacion) {
    return async function accionConActualizacion(...args) {
      await operacion(...args);
      paginacion.actualizar();
    };
  }

  function handleChangeFiltro(nuevoFiltro) {
    setFiltro(nuevoFiltro);
    paginacion.irAPagina(1);
    paginacion.actualizar();
  }

  return (
    <div className="card">
      <Formulario onSubmit={actualizar(crearTarea)} />
      <Filtrador filtro={filtro} onChangeFiltro={handleChangeFiltro}/>
      <ListadoTareas
        tareas={data}
        onFinalizar={actualizar(finalizarTarea)}
        onDelete={actualizar(eliminarTarea)}
      />
      <Paginador {...paginacion} />
    </div>
  );
}
