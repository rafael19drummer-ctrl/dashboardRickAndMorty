export default function EstadoVazio({ mensagem, aoTentarNovamente, rotuloBotao }) {
  return (
    <div className="estado estado-vazio">
      <p>{mensagem}</p>
      {aoTentarNovamente && (
        <button type="button" className="botao-primario" onClick={aoTentarNovamente}>
          {rotuloBotao}
        </button>
      )}
    </div>
  )
}
