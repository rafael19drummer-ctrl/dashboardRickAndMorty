import { traduzirEspecie, traduzirGenero, traduzirStatus } from '../../services/traducoes.js'

export default function PersonagemCard({ personagem }) {
  const statusTraduzido = traduzirStatus(personagem.status)

  return (
    <article className="card personagem-card">
      <div className="card-imagem">
        <img src={personagem.image} alt={`Foto de ${personagem.name}`} loading="lazy" />
        <span className={`badge badge-${personagem.status.toLowerCase()}`}>
          {statusTraduzido}
        </span>
      </div>
      <div className="card-corpo">
        <h3 className="card-titulo">{personagem.name}</h3>
        <ul className="lista-info">
          <li>
            <span>Espécie</span>
            {traduzirEspecie(personagem.species)}
          </li>
          <li>
            <span>Gênero</span>
            {traduzirGenero(personagem.gender)}
          </li>
          <li>
            <span>Origem</span>
            {personagem.origin?.name ?? 'Desconhecida'}
          </li>
          <li>
            <span>Localização</span>
            {personagem.location?.name ?? 'Desconhecida'}
          </li>
        </ul>
      </div>
    </article>
  )
}
