export default function SeletorFiltro({ rotulo, valor, aoAlterar, opcoes, placeholderTodos }) {
  return (
    <label className="campo-filtro">
      <span className="rotulo-filtro">{rotulo}</span>
      <select
        value={valor}
        onChange={(e) => aoAlterar(e.target.value)}
      >
        <option value="">{placeholderTodos}</option>
        {opcoes.map((opcao) => (
          <option key={opcao} value={opcao}>
            {opcao}
          </option>
        ))}
      </select>
    </label>
  )
}
