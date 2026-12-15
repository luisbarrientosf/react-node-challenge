import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { deletePost, selectFilteredPosts } from './postsSlice'

export function PostList() {
  const dispatch = useAppDispatch()
  const posts = useAppSelector(selectFilteredPosts)
  const { status, error } = useAppSelector((state) => state.posts)
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const handleDelete = async (id: number) => {
    setDeletingId(id)
    setDeleteError(null)
    try {
      await dispatch(deletePost(id)).unwrap()
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'No se pudo eliminar')
    } finally {
      setDeletingId(null)
    }
  }

  if (status === 'idle' || status === 'loading') {
    return <p className="status">Cargando posts…</p>
  }
  if (status === 'failed') {
    return <p className="status status--error">Error al cargar posts: {error}</p>
  }

  return (
    <>
      {deleteError && <p className="status status--error">{deleteError}</p>}
      <table className="posts-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {posts.length === 0 ? (
            <tr>
              <td colSpan={3} className="empty">
                No hay posts
              </td>
            </tr>
          ) : (
            posts.map((post) => (
              <tr key={post.id}>
                <td>{post.name}</td>
                <td>{post.description}</td>
                <td>
                  <button
                    type="button"
                    className="link-button"
                    disabled={deletingId === post.id}
                    onClick={() => void handleDelete(post.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  )
}
