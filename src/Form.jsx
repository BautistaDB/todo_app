import { useState } from "react";

export function Formulario ({onSubmit}){
  const [showForm, setShowForm] = useState(false);
  const[titulo, setTitulo] = useState("");
  const[descripcion, setDescripcion] = useState("");

  function handleSubmit() {
    onSubmit({ titulo, descripcion, finalizada: false });
    handleFormClick();
}

 function handleFormClick() {
    setShowForm(!showForm);
    setDescripcion("")
    setTitulo("")
  }

  return(
    <>
    <button onClick={handleFormClick}>{showForm ? '-' : '+ '}</button>
      {showForm && (
        <form onSubmit={handleSubmit}>
          <label>Tarea: <input type="text" value={titulo} onChange={e => setTitulo(e.target.value)} required/></label>
          <br /><br />
          <label>Descripcion: <textarea type="text" value={descripcion} onChange={e => setDescripcion(e.target.value)}/></label>
          <br />      <br />
          <button type="submit">Agregar Tarea</button>
          <button type="button" onClick={handleFormClick}>Cancelar</button>
        </form>
      )}
    </>
  );
}