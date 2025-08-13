import { useState } from 'react'
import { Formulario } from './Form';
import './App.css'

/**
 * @typedef {Object} Tarea
 * @property {string} titulo
 * @property {string} descripcion - Opcional (quedaría como string vacío)
 * @property {boolean} finalizada
 */

export function App() {
  const [tareas, setTareas] = useState([]);

  console.log(tareas);

function crearTarea({titulo, descripcion, finalizada}){
    setTareas([...tareas, { titulo, descripcion, finalizada }]);
  }

  return (
    <div className='card'>
      <Formulario onSubmit={crearTarea}/>
      <div className='tarea'>
      </div>
      {/*
        * Botón + Modal - Formulario de creación
        * - Al clickear el botón "+" mostrar un modal con un formulario
        * - El formulario deberá tener los botones "Guardar" y Cancelar
        * - Al guardar, deberá cerrarse el formulario y agregarse la tarea al array de toDos
        */}

      
      {/*
        * Listado de tareas
        * - Mostrar todos las tareas
        * - Pasar la tarea a finalizada al hacerle click
        */}
    </div>
  );
}


