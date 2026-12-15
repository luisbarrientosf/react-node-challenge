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
    <div className="connection-error" role="alert">
      <strong>Error de conexión.</strong> {message}
    </div>
  )
}
