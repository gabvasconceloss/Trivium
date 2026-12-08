const PELE = '#F2C4A0'
const TRACO = '#2A2440'

function Busto({ roupa, pele = PELE }) {
  return (
    <>
      <path d="M8 66c0-13 10-19 24-19s24 6 24 19Z" fill={roupa} />
      <path d="M27 38h10v9a5 5 0 0 1-10 0Z" fill={pele} />
      <path d="M27 42c3 2.4 7 2.4 10 0v3c-3 2-7 2-10 0Z" fill="#000" opacity=".12" />
      <ellipse cx="32" cy="30" rx="12.5" ry="13.5" fill={pele} />
    </>
  )
}

function Sorriso() {
  return <path d="M28 36.5c2 2.4 6 2.4 8 0" fill="none" stroke={TRACO} strokeWidth="1.8" strokeLinecap="round" />
}

function Padrao() {
  return (
    <>
      <rect width="64" height="64" fill="#C9D7FF" />
      <Busto roupa="#3B5FE0" />
      <path d="M18.5 30C17 18 23 12 33 12c9 0 14 6 12.5 18-2-2-3-5-3.5-8-6 2-13 2-18 0-1.5 3-3 6-5.5 8Z" fill="#4A2F27" />
      <circle cx="27" cy="30" r="1.8" fill={TRACO} />
      <circle cx="37" cy="30" r="1.8" fill={TRACO} />
      <Sorriso />
    </>
  )
}

function OlhosAnime({ cor }) {
  return (
    <>
      <ellipse cx="26.5" cy="31" rx="2.9" ry="3.9" fill={cor} />
      <ellipse cx="37.5" cy="31" rx="2.9" ry="3.9" fill={cor} />
      <circle cx="27.5" cy="29.5" r="1.2" fill="#fff" />
      <circle cx="38.5" cy="29.5" r="1.2" fill="#fff" />
    </>
  )
}

function AnimeUm() {
  return (
    <>
      <rect width="64" height="64" fill="#DCCBFF" />
      <Busto roupa="#2A2440" />
      <path d="M17 33 12 24l6-1-3-9 8 2 2-9 8 5 6-6 2 8 8-2-3 8 6 3-7 10-3-8-5 1-3-5-5 6-4-3-5 5Z" fill="#6D3FE0" />
      <OlhosAnime cor="#4B1FB8" />
      <Sorriso />
      <path d="M18 30v5M46 30v5" stroke="#F5A623" strokeWidth="5" strokeLinecap="round" />
      <path d="M46 37c0 4-3 6-7 6" fill="none" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" />
    </>
  )
}

function AnimeDois() {
  return (
    <>
      <rect width="64" height="64" fill="#FFD3DE" />
      <path d="M15 52V30c0-12 7-19 17-19s17 7 17 19v22Z" fill="#A8323F" />
      <Busto roupa="#22B8A0" />
      <path d="M18.5 30C18 19 23 14 32 14s14 5 13.5 16c-3-1-4-4-4.5-7l-3 4-3-5-5 5-2-4c-1 4-4 7-9.5 7Z" fill="#C6404F" />
      <OlhosAnime cor="#14695C" />
      <Sorriso />
      <path d="m43 16-7-4v8Zm0 0 7-4v8Z" fill="#F5A623" />
      <circle cx="43" cy="16" r="2" fill="#C97F0A" />
    </>
  )
}

function Oculos() {
  return (
    <>
      <rect width="64" height="64" fill="#FFE0A3" />
      <Busto roupa="#E8564C" pele="#B9794F" />
      <path d="M19 25c0-9 5-14 13-14s13 5 13 14Z" fill="#1F2A5C" />
      <path d="M18 23.5h30c3 0 5 1.5 5 3.5H18Z" fill="#16204A" />
      <path d="M20 29h24v2c0 4-2 6-5 6s-5-2-6-5h-2c-1 3-3 5-6 5s-5-2-5-6Z" fill="#17141F" />
      <path d="m23 34 4-4M36 34l4-4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".55" />
      <path d="M28.5 39.5c2 1.5 5 1.3 7-.7" fill="none" stroke={TRACO} strokeWidth="1.8" strokeLinecap="round" />
    </>
  )
}

function Robo() {
  return (
    <>
      <rect width="64" height="64" fill="#B9ECE2" />
      <path d="M12 66c0-11 7-15 20-15s20 4 20 15Z" fill="#48607D" />
      <rect x="27" y="44" width="10" height="9" fill="#34475F" />
      <path d="M32 18v-7" stroke="#48607D" strokeWidth="2.5" />
      <circle cx="32" cy="9.5" r="3.5" fill="#F5A623" />
      <rect x="11" y="27" width="6" height="11" rx="2" fill="#48607D" />
      <rect x="47" y="27" width="6" height="11" rx="2" fill="#48607D" />
      <rect x="15" y="17" width="34" height="29" rx="8" fill="#F4F8FB" />
      <rect x="19" y="23" width="26" height="17" rx="5" fill="#16204A" />
      <circle cx="26.5" cy="30" r="2.7" fill="#5FF0D8" />
      <circle cx="37.5" cy="30" r="2.7" fill="#5FF0D8" />
      <path d="M28 35.5h8" stroke="#5FF0D8" strokeWidth="1.8" strokeLinecap="round" />
    </>
  )
}

const MAGO = {
  fundo: '#C7D2FF',
  cores: { a: '#4A3BC4', b: '#33278F', y: '#F5C542', s: '#F2C4A0', k: '#2A2440', w: '#F7F7FB', m: '#C98F7A' },
  linhas: [
    '................',
    '........aa......',
    '.......aaa......',
    '......aaaaa.....',
    '.....aaayaa.....',
    '.....aayyyaa....',
    '....aaaayaaa....',
    '..bbbbbbbbbbbb..',
    '....ssssssss....',
    '....ssksskss....',
    '....ssssssss....',
    '....wwwwwwww....',
    '....wwwmmwww....',
    '.....wwwwww.....',
    '...aaawwwwaaa...',
    '..aaaaawwaaaaa..'
  ]
}

const ELFO = {
  fundo: '#CDEFC9',
  cores: { h: '#E3B341', s: '#F6D3B3', k: '#1F5C3A', m: '#C8655B', g: '#2E7D4F', y: '#F5C542' },
  linhas: [
    '................',
    '................',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '...hhhhhhhhhh...',
    '...hhhsssshhh...',
    '...hssssssssh...',
    '.ss.hssssssh.ss.',
    '..ssssksskssss..',
    '...ssssssssss...',
    '...hssssssssh...',
    '...hsssmmsssh...',
    '...hhsssssshh...',
    '...hh..ss..hh...',
    '...gggggggggg...',
    '..gggggyyggggg..'
  ]
}

function Pixel({ desenho }) {
  return (
    <>
      <rect width="64" height="64" fill={desenho.fundo} />
      <g shapeRendering="crispEdges">
        {desenho.linhas.flatMap((linha, y) =>
          [...linha].map((cor, x) => desenho.cores[cor] && <rect key={`${x}-${y}`} x={x * 4} y={y * 4} width="4" height="4" fill={desenho.cores[cor]} />)
        )}
      </g>
    </>
  )
}

const AVATARES = {
  avatar_padrao: <Padrao />,
  avatar_anime_1: <AnimeUm />,
  avatar_anime_2: <AnimeDois />,
  avatar_pixel_1: <Pixel desenho={MAGO} />,
  avatar_pixel_2: <Pixel desenho={ELFO} />,
  avatar_robo_1: <Robo />,
  avatar_emoji_1: <Oculos />
}

export default function Avatar({ chave, className = '' }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`block overflow-hidden rounded-full ${className}`}>
      {AVATARES[chave] || AVATARES.avatar_padrao}
    </svg>
  )
}
