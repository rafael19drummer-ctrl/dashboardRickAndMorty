export default function EstadoErro({ mensagem, aoTentarNovamente }) {
  return (
    <div className="estado estado-erro" role="alert">
      <p>{mensagem}</p>
      {aoTentarNovamente && (
        <button type="button" className="botao-primario" onClick={aoTentarNovamente}>
          Tentar novamente
        </button>
      )}
    </div>
  )
}
