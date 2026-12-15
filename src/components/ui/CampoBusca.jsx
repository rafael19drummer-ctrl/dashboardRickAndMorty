export default function CampoBusca({ rotulo, valor, aoAlterar, placeholder }) {
  return (
    <label className="campo-busca">
      <span className="rotulo-filtro">{rotulo}</span>
      <input
        type="search"
        value={valor}
        onChange={(e) => aoAlterar(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  )
}
