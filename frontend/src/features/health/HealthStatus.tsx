import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { fetchHealth } from './healthSlice'

export function HealthStatus() {
  const dispatch = useAppDispatch()
  const { status, data, error } = useAppSelector((state) => state.health)

  useEffect(() => {
    void dispatch(fetchHealth())
  }, [dispatch])

  if (status === 'idle' || status === 'loading') {
    return <p className="status">Checking backend…</p>
  }
  if (status === 'failed') {
    return <p className="status status--error">Backend unreachable: {error}</p>
  }
  return (
    <p className="status status--ok">
      Backend: {data?.status} · Database: {data?.database}
    </p>
  )
}
