import { useAppSelector } from '../app/hooks'
import type { ServiceStatus } from '../features/health/healthSlice'

const statusStyles: Record<'ok' | 'error' | 'pending', string> = {
  ok: 'bg-accent-500',
  error: 'bg-red-500',
  pending: 'bg-stone-300 animate-pulse',
}

const statusText: Record<'ok' | 'error' | 'pending', string> = {
  ok: 'ok',
  error: 'error',
  pending: '…',
}

function StatusBadge({
  label,
  value,
}: {
  label: string
  value: ServiceStatus | null
}) {
  const state = value ?? 'pending'
  return (
    <span
      className="inline-flex h-7 items-center gap-2 rounded-full border border-stone-200 bg-white px-2.5 text-xs font-medium text-stone-600"
      title={`${label}: ${statusText[state]}`}
    >
      <span className={`size-1.5 rounded-full ${statusStyles[state]}`} />
      {label}
      <span
        className={`font-mono ${state === 'error' ? 'text-red-600' : 'text-stone-400'}`}
      >
        {statusText[state]}
      </span>
    </span>
  )
}

export function Header() {
  const { backend, database } = useAppSelector((state) => state.health)

  return (
    <header className="sticky top-0 z-10 border-b border-stone-200/80 bg-stone-50/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-lg bg-stone-900 font-mono text-[13px] font-semibold text-white"
          >
            rn
          </span>
          <h1 className="text-[15px] leading-tight font-semibold tracking-tight">
            react-node-challenge
            <span className="block text-xs font-normal text-stone-500">
              para TCIT
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge label="Backend" value={backend} />
          <StatusBadge label="Database" value={database} />
        </div>
      </div>
    </header>
  )
}
