import { HealthStatus } from './features/health/HealthStatus'
import { PostsPage } from './features/posts/PostsPage'

function App() {
  return (
    <main className="container">
      <h1>Posts</h1>
      <HealthStatus />
      <PostsPage />
    </main>
  )
}

export default App
