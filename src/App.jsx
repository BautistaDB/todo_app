import { useState, useEffect } from 'react'
import { Formulario } from './Form';
import './App.css'
import { ListadoTareas } from './ListaTareas';
import { crearTarea } from './lib';
import { finalizarTarea } from './lib';
import { eliminarTarea } from './lib';

/**
 * @typedef {Object} Tarea
 * @property {string} titulo
 * @property {string} descripcion - Opcional (quedaría como string vacío)
 * @property {boolean} finalizada
 * @property {Date} vencimiento 
 */

export function App() {
  const [tareas, setTareas] = useState([]);
  
  const getTareas = async () => {
    const res = await fetch("http://localhost:3000/tareas");
    const data = await res.json();
    setTareas(data.map(tarea => ({ ...tarea, vencimiento: new Date(tarea.vencimiento) })));
  };
  
  useEffect(() => {
    getTareas();
  }, []);
  
  const handleFinalizar = async (id, finalizada) => {
    await finalizarTarea(id, finalizada);
    getTareas();
  };

  const handleDelete = async (id) => {
    await eliminarTarea(id);
    getTareas();
}
  
  return (
    <div className='card'>
      <Formulario onSubmit={crearTarea}/>
      <ListadoTareas tareas={tareas} onFinalizar={handleFinalizar} onDelete={handleDelete} />
    </div>
  );
}


