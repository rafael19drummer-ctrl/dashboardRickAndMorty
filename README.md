# Rick and Morty Dashboard

## Informações do Estudante

- **Nome completo:** [Rafael José da Silva Santos]
- **Número de matrícula:** [01915009]

## Descrição do Projeto

O **Rick and Morty Dashboard** é uma aplicação web responsiva que consome a [Rick and Morty API](https://rickandmortyapi.com/) para exibir informações sobre os personagens e episódios da série animada. O projeto foi desenvolvido como atividade acadêmica individual, com interface totalmente em português (PT-BR).

A aplicação permite explorar os personagens com busca por nome, filtros por status, espécie e gênero, além de navegar pelos episódios com busca por nome ou código (ex.: S01E01), tudo com paginação funcional apoiada na paginação da própria API.

## Objetivos da Aplicação

- Consumir dados em tempo real da API oficial de Rick and Morty.
- Exibir personagens com imagem, nome, status, espécie, gênero, origem e localização atual.
- Exibir episódios com nome, código, data de exibição, número da temporada e número do episódio.
- Oferecer busca, filtros e paginação funcionais.
- Tratar carregamento, erros de rede e resultados vazios de forma amigável.
- Praticar componentes reutilizáveis em React com uma estrutura de pastas clara.

## Tecnologias e Versões Utilizadas

| Tecnologia | Versão |
| --- | --- |
| React | ^18.3.1 |
| React DOM | ^18.3.1 |
| Vite | ^5.4.2 |
| ESLint | ^9.9.1 |
| JavaScript (ES Modules) | ES2020+ |
| CSS3 | - |

## Software Necessário e Ambiente

- **Node.js** versão 18 ou superior (inclui o npm).
- Um navegador moderno (Chrome, Firefox, Edge ou Safari).
- **Conexão com a internet** — obrigatória, pois todos os dados são obtidos em tempo real da API pública. Sem internet, a aplicação exibirá mensagens de erro amigáveis.

## Instalação

1. Clone o repositório:

   ```bash
   git clone https://github.com/SEU-USUARIO/dashboardRickAndMorty.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd dashboardRickAndMorty
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

## Execução

Para iniciar o servidor de desenvolvimento, execute:

```bash
npm run dev
```

A aplicação estará disponível no endereço local:

```
http://localhost:5173
```

Para gerar a versão de produção:

```bash
npm run build
```

Para visualizar a versão de produção localmente:

```bash
npm run preview
```

## Estrutura de Pastas

```
dashboardRickAndMorty/
├── index.html
├── package.json
├── LICENSE
├── README.md
├── .gitignore
├── public/
│   └── vite.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── assets/
    ├── components/
    │   ├── cards/
    │   │   ├── PersonagemCard.jsx
    │   │   └── EpisodioCard.jsx
    │   └── ui/
    │       ├── CampoBusca.jsx
    │       ├── SeletorFiltro.jsx
    │       ├── EstadoCarregamento.jsx
    │       ├── EstadoErro.jsx
    │       ├── EstadoVazio.jsx
    │       └── Paginacao.jsx
    ├── pages/
    │   ├── PersonagensPage.jsx
    │   └── EpisodiosPage.jsx
    └── services/
        ├── api.js
        └── traducoes.js
```

## API Rick and Morty

- **Documentação oficial:** <https://rickandmortyapi.com/documentation>
- **Endpoint de personagens:** <https://rickandmortyapi.com/api/character>
- **Endpoint de episódios:** <https://rickandmortyapi.com/api/episode>

A aplicação utiliza os parâmetros de busca e filtro suportados pela API (`name`, `status`, `species`, `gender` e `page` para personagens; `name`, `episode` e `page` para episódios) e respeita o limite de 20 resultados por página imposto pela API.

> **Observação:** é necessária conexão com a internet para que os dados sejam carregados, pois a aplicação não possui backend próprio nem dados estáticos.

## Licença

Este projeto está licenciado sob a Licença MIT. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.
