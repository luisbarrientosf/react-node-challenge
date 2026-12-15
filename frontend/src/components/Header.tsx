import { useAppSelector } from '../app/hooks'
import type { ServiceStatus } from '../features/health/healthSlice'

function StatusBadge({
  label,
  value,
}: {
  label: string
  value: ServiceStatus | null
}) {
  const modifier = value === null ? 'pending' : value
  return (
    <span className={`badge badge--${modifier}`}>
      {label}: {value ?? '…'}
    </span>
  )
}

export function Header() {
  const { backend, database } = useAppSelector((state) => state.health)

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <h1 className="app-header__title">react-node-challenge para TCIT</h1>
        <div className="app-header__badges">
          <StatusBadge label="Backend" value={backend} />
          <StatusBadge label="Database" value={database} />
        </div>
      </div>
    </header>
  )
}
