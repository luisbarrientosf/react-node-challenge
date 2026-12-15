import { useAppSelector } from '../app/hooks'
import { StatusBadge } from './StatusBadge'

export function Header() {
  const { backend, database } = useAppSelector((state) => state.health)

  return (
    <header className="sticky top-0 z-10 border-b border-stone-200/80 bg-stone-50/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <h1 className="text-[15px] leading-tight font-semibold tracking-tight">
          react-node-challenge
          <span className="block text-xs font-normal text-stone-500">
            para TCIT
          </span>
        </h1>
        <div className="flex items-center gap-2">
          <StatusBadge label="Backend" value={backend} />
          <StatusBadge label="Database" value={database} />
        </div>
      </div>
    </header>
  )
}
