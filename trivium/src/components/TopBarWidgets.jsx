import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { calcularNivelLocal } from '../lib/utils'

export default function TopBarWidgets() {
  const { aluno } = useAuth()
  const navigate = useNavigate()

  if (!aluno) return null

  const nivelOficial = aluno.nivel ?? calcularNivelLocal(aluno.xp).nivel

  return (
    <div className="flex justify-end mb-4">
      <button onClick={() => navigate('/perfil')} className="flex items-center gap-2.5 touch-target">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-ink dark:text-white leading-tight">{aluno.nome}</p>
          <p className="text-xs text-primary font-medium leading-tight">
            LVL {nivelOficial} · {aluno.xp} XP
          </p>
        </div>
        <div className="relative w-9 h-9 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold text-sm shrink-0 ring-2 ring-border dark:ring-white/10">
          {aluno.nome?.[0]?.toUpperCase()}
          <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-streak text-white text-[9px] font-bold flex items-center justify-center">
            {nivelOficial}
          </span>
        </div>
      </button>
    </div>
  )
}
