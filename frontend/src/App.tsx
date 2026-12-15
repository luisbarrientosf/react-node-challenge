import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './app/hooks'
import { ConnectionError } from './components/ConnectionError'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { fetchHealth } from './features/health/healthSlice'
import { PostsPage } from './features/posts/PostsPage'

function App() {
  const dispatch = useAppDispatch()
  const { status, backend, database } = useAppSelector((state) => state.health)

  useEffect(() => {
    void dispatch(fetchHealth())
  }, [dispatch])

  const healthy = backend === 'ok' && database === 'ok'

  return (
    <div className="layout">
      <Header />
      <main className="container">
        {status !== 'done' ? (
          <p className="status">Verificando conexión…</p>
        ) : healthy ? (
          <PostsPage />
        ) : (
          <ConnectionError backend={backend} />
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App
