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

export function StatusBadge({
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
