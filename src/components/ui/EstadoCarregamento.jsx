export default function EstadoCarregamento({ mensagem }) {
  return (
    <div className="estado estado-carregamento" role="status" aria-live="polite">
      <span className="portal-spinner" aria-hidden="true" />
      <p>{mensagem}</p>
    </div>
  )
}
