export function gerarId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function formatarTempoRelativo(dataIso) {
  if (!dataIso) return '—'
  const agora = new Date()
  const data = new Date(dataIso)
  const diffMin = Math.floor((agora - data) / 60000)
  const diffHoras = Math.floor(diffMin / 60)
  const diffDias = Math.floor(diffHoras / 24)
  if (diffMin < 1) return 'Agora mesmo'
  if (diffMin < 60) return `Há ${diffMin} min`
  if (diffHoras < 24) return diffHoras === 1 ? 'Há 1 hora' : `Há ${diffHoras} horas`
  if (diffDias === 1) return 'Ontem'
  if (diffDias < 7) return `Há ${diffDias} dias`
  if (diffDias < 14) return 'Há 1 semana'
  if (diffDias < 30) return `Há ${Math.floor(diffDias / 7)} semanas`
  return data.toLocaleDateString('pt-BR')
}

export function formatarDataCurta(dataIso) {
  if (!dataIso) return '—'
  return new Date(`${dataIso}T00:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

export const CORES_CADERNO = ['#3B5FE0', '#22B8A0', '#F5A623', '#E8564C', '#8B5CF6', '#0EA5C4']
export const ICONES_CADERNO = [
  { chave: 'livro', nome: 'Caderno' },
  { chave: 'calculo', nome: 'Matemática' },
  { chave: 'mundo', nome: 'Geografia' },
  { chave: 'ciencia', nome: 'Ciências' },
  { chave: 'arte', nome: 'Arte' },
  { chave: 'historia', nome: 'História' },
  { chave: 'idiomas', nome: 'Idiomas' },
  { chave: 'quimica', nome: 'Química' },
  { chave: 'musica', nome: 'Música' },
  { chave: 'tecnologia', nome: 'Tecnologia' }
]

const ALFABETO_CODIGO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

export function gerarCodigoAleatorio(tamanho = 6) {
  let codigo = ''
  for (let i = 0; i < tamanho; i++) {
    codigo += ALFABETO_CODIGO[Math.floor(Math.random() * ALFABETO_CODIGO.length)]
  }
  return codigo
}

export function primeiroNome(nomeCompleto = '') {
  return nomeCompleto.trim().split(' ')[0] || nomeCompleto
}

export function calcularNivelLocal(xpTotal) {
  let nivel = 1
  let restante = xpTotal
  let necessario = 100
  while (restante >= necessario) {
    restante -= necessario
    nivel += 1
    necessario = 100 + 50 * (nivel - 1)
  }
  return { nivel, xpAtual: restante, xpNecessario: necessario }
}
