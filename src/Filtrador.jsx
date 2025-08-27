export default function Filtrador({ filtro, onChangeFiltro }) {

  return (
    <div className="filtrador">
      <label>Filtrar por:</label>
      <select value={filtro} onChange={e => onChangeFiltro(e.target.value)}>
        <option value="incompleta">Incompletas</option>
        <option value="finalizadas">Finalizadas</option>
        <option value="vencidas">Vencidas</option>
        <option value="todas">Todas</option>
      </select>
    </div>
  );
}
