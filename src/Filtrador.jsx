import { useState } from "react";

export default function Filtrador() {
    const [filtro, setFiltro] = useState("todas");

  return (
    <div className="filtrador">
      <label>Filtrar por:</label>
        <select value={filtro} onChange={e => setFiltro(e.target.value)}>
            <option value="inocompleta">Incompletas</option>
            <option value="finalizadas">Finalizadas</option>
            <option value="vencidas">Vencidas</option>
            <option value="todas">Todas</option>
        </select>
    </div>
  );
}
