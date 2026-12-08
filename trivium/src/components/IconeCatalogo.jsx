import {
  IconAward, IconBook, IconBookOpen, IconCalculator, IconCalendarCheck, IconFlask, IconFolder, IconGlobe,
  IconLanguages, IconLaptop, IconMicroscope, IconMusic, IconPalette, IconScroll, IconTrophy, IconUsers
} from './icons'

const ICONES = {
  livro: IconBook,
  calculo: IconCalculator,
  mundo: IconGlobe,
  ciencia: IconMicroscope,
  arte: IconPalette,
  historia: IconScroll,
  idiomas: IconLanguages,
  quimica: IconFlask,
  musica: IconMusic,
  tecnologia: IconLaptop,
  trofeu: IconTrophy,
  leitura: IconBookOpen,
  turma: IconUsers,
  organizacao: IconFolder,
  medalha: IconAward,
  calendario: IconCalendarCheck
}

const VALORES_ANTIGOS = {
  0x1f4d8: 'livro',
  0x1f9ee: 'calculo',
  0x1f30e: 'mundo',
  0x1f52c: 'ciencia',
  0x1f3a8: 'arte',
  0x1f4dc: 'historia',
  0x1f5e3: 'idiomas',
  0x2697: 'quimica',
  0x1f3b5: 'musica',
  0x1f4bb: 'tecnologia',
  0x1f3c6: 'trofeu',
  0x1f4d6: 'leitura',
  0x1f465: 'turma',
  0x1f5c2: 'organizacao',
  0x1f947: 'medalha',
  0x1f4c5: 'calendario'
}

export default function IconeCatalogo({ valor, ...props }) {
  const Icone = ICONES[valor] || ICONES[VALORES_ANTIGOS[valor?.codePointAt(0)]] || IconBook
  return <Icone {...props} />
}
