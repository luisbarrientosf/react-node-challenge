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
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        {status !== 'done' ? (
          <p className="py-16 text-center text-sm text-stone-500" role="status">
            Verificando conexión…
          </p>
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
