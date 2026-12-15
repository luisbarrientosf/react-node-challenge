import { RotateCw, Unplug } from 'lucide-react'
import type { ServiceStatus } from '../features/health/healthSlice'

export function ConnectionError({
  backend,
}: {
  backend: ServiceStatus | null
}) {
  const message =
    backend === 'error'
      ? 'No se pudo conectar con el backend.'
      : 'No se pudo conectar con la base de datos.'

  return (
    <div
      role="alert"
      className="mx-auto mt-6 max-w-md animate-enter rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm sm:mt-16 sm:p-8"
    >
      <span className="mx-auto grid size-11 place-items-center rounded-full bg-red-50 text-red-600">
        <Unplug className="size-5" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-base font-semibold tracking-tight">
        Error de conexión
      </h2>
      <p className="mt-1 text-sm text-stone-600">{message}</p>
      <button
        type="button"
        className="btn-secondary mt-6 w-full sm:w-auto"
        onClick={() => window.location.reload()}
      >
        <RotateCw className="size-4" aria-hidden="true" />
        Reintentar
      </button>
    </div>
  )
}
