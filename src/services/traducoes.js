export const OPCOES_STATUS = ['Vivo', 'Morto', 'Desconhecido']

export const OPCOES_ESPECIE = ['Human', 'Alien', 'Humanoid', 'Robot', 'Animal', 'Mythological Creature', 'Disease', 'Poopybutthole']

export const OPCOES_GENERO = ['Female', 'Male', 'Genderless', 'Unknown']

export function traduzirStatus(status) {
  switch (status) {
    case 'Alive':
      return 'Vivo'
    case 'Dead':
      return 'Morto'
    default:
      return 'Desconhecido'
  }
}

export function traduzirGenero(genero) {
  switch (genero) {
    case 'Female':
      return 'Feminino'
    case 'Male':
      return 'Masculino'
    case 'Genderless':
      return 'Sem gênero'
    default:
      return 'Desconhecido'
  }
}

export function traduzirEspecie(especie) {
  const mapa = {
    Human: 'Humano',
    Alien: 'Alienígena',
    Humanoid: 'Humanoide',
    Robot: 'Robô',
    Animal: 'Animal',
    'Mythological Creature': 'Criatura Mitológica',
    Disease: 'Doença',
    Poopybutthole: 'Poopybutthole',
    Cronenberg: 'Cronenberg',
    'Genetic experiment': 'Experimento Genético',
  }
  return mapa[especie] ?? especie
}

export function traduzirValorParaParametro(valor, tipo) {
  const mapaEspecie = {
    Humano: 'Human',
    Alienígena: 'Alien',
    Humanoide: 'Humanoid',
    'Robô': 'Robot',
    Animal: 'Animal',
    'Criatura Mitológica': 'Mythological Creature',
    Doença: 'Disease',
    Poopybutthole: 'Poopybutthole',
  }
  const mapaGenero = {
    Feminino: 'Female',
    Masculino: 'Male',
    'Sem gênero': 'Genderless',
    Desconhecido: 'unknown',
  }
  if (tipo === 'status') {
    return { Vivo: 'alive', Morto: 'dead', Desconhecido: 'unknown' }[valor]
  }
  if (tipo === 'especie') return mapaEspecie[valor]
  if (tipo === 'genero') return mapaGenero[valor]
  return valor
}
