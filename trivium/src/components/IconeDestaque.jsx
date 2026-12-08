const TONS = {
  primary: 'bg-primary-light text-primary dark:bg-primary/20 dark:text-[#9DB2FF]',
  accent: 'bg-accent-light text-accent-dark dark:bg-accent/20 dark:text-[#6FDDCB]',
  ai: 'bg-ai-light text-ai-dark dark:bg-ai/20 dark:text-[#C4A9FF]',
  streak: 'bg-streak-light text-[#A86500] dark:bg-streak/20 dark:text-[#FFC966]',
  neutro: 'bg-black/5 text-ink-soft dark:bg-white/10 dark:text-white/50'
}

const TAMANHOS = {
  md: 'h-10 w-10 rounded-xl [&>svg]:h-5 [&>svg]:w-5',
  lg: 'h-16 w-16 rounded-2xl [&>svg]:h-8 [&>svg]:w-8 [&>svg]:[stroke-width:1.5]'
}

export default function IconeDestaque({ tom = 'primary', tamanho = 'md', className = '', children }) {
  return <span className={`inline-flex shrink-0 items-center justify-center ${TONS[tom]} ${TAMANHOS[tamanho]} ${className}`}>{children}</span>
}
