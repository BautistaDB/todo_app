import { useState } from "react";

export function Formulario ({onSubmit}){
  const [showForm, setShowForm] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [vencimiento, setVencimiento] = useState("")

  function handleSubmit(e) {
    e.preventDefault();
    
    const ahora = new Date()
    const fechaVencimiento = new Date(vencimiento);
    
    if (fechaVencimiento <= ahora) {
      alert("La fecha de vencimiento debe ser mayor a la fecha y hora actual.");
      return;
    }
    onSubmit({ titulo, descripcion, finalizada: false, vencimiento: fechaVencimiento });
    
    handleFormClick();
}

 function handleFormClick() {
    setShowForm(!showForm);
    setDescripcion("")
    setTitulo("")
    setVencimiento("")
  }

  return(
    <>
    <button onClick={handleFormClick}>{showForm ? '-' : '+ '}</button>
      {showForm && (
        <form onSubmit={handleSubmit}>
          <label>Tarea: <input type="text" value={titulo} onChange={e => setTitulo(e.target.value)} required/></label>
          <br /><br />
          <label>Descripcion: <textarea type="text" value={descripcion} onChange={e => setDescripcion(e.target.value)}/></label>
          <br /><br />
          <input type="datetime-local" value={vencimiento} onChange={e => setVencimiento(e.target.value)} required></input>
          <br /> <br />
          <button type="submit">Agregar Tarea</button>
          <button type="button" onClick={handleFormClick}>Cancelar</button>
        </form>
      )}
    </>
  );
}