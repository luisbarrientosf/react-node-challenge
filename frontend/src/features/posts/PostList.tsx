import { Inbox, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { deletePost, selectFilteredPosts, type Post } from './postsSlice'

function DeleteButton({
  post,
  deleting,
  onDelete,
}: {
  post: Post
  deleting: boolean
  onDelete: (id: number) => void
}) {
  return (
    <button
      type="button"
      disabled={deleting}
      onClick={() => onDelete(post.id)}
      aria-label={`Eliminar ${post.name}`}
      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-stone-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:ring-4 focus-visible:ring-red-500/10 focus-visible:outline-none active:translate-y-px disabled:pointer-events-none disabled:opacity-40"
    >
      <Trash2 className="size-4" aria-hidden="true" />
      <span className="max-sm:sr-only">
        {deleting ? 'Eliminando…' : 'Eliminar'}
      </span>
    </button>
  )
}

function Skeleton() {
  return (
    <ul className="divide-y divide-stone-100" aria-label="Cargando posts">
      {[0, 1, 2].map((i) => (
        <li key={i} className="flex items-center gap-6 px-4 py-4 sm:px-6">
          <span className="h-3.5 w-28 animate-pulse rounded bg-stone-200/70" />
          <span className="h-3.5 flex-1 animate-pulse rounded bg-stone-100" />
        </li>
      ))}
    </ul>
  )
}

export function PostList() {
  const dispatch = useAppDispatch()
  const posts = useAppSelector(selectFilteredPosts)
  const { status, error, nameFilter } = useAppSelector((state) => state.posts)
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
    return <Skeleton />
  }
  if (status === 'failed') {
    return (
      <p role="alert" className="px-4 py-10 text-center text-sm text-red-600 sm:px-6">
        Error al cargar posts: {error}
      </p>
    )
  }

  return (
    <>
      {deleteError && (
        <p
          role="alert"
          className="border-b border-red-100 bg-red-50 px-4 py-2.5 text-sm text-red-700 sm:px-6"
        >
          {deleteError}
        </p>
      )}

      {posts.length === 0 ? (
        <div className="flex flex-col items-center px-4 py-14 text-center">
          <span className="grid size-10 place-items-center rounded-full bg-stone-100 text-stone-400">
            <Inbox className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-sm font-medium text-stone-700">No hay posts</p>
          <p className="mt-0.5 text-sm text-stone-500">
            {nameFilter.trim()
              ? 'Ningún nombre coincide con el filtro.'
              : 'Crea el primero con el formulario de abajo.'}
          </p>
        </div>
      ) : (
        <>
          {/* Mobile: stacked cards */}
          <ul className="divide-y divide-stone-100 md:hidden">
            {posts.map((post) => (
              <li key={post.id} className="flex items-start gap-3 py-3.5 pr-2 pl-4">
                <div className="min-w-0 flex-1">
                  <p className="font-medium break-words text-stone-900">{post.name}</p>
                  <p className="mt-0.5 text-sm break-words text-stone-500">
                    {post.description}
                  </p>
                </div>
                <DeleteButton
                  post={post}
                  deleting={deletingId === post.id}
                  onDelete={(id) => void handleDelete(id)}
                />
              </li>
            ))}
          </ul>

          {/* Desktop: table */}
          <table className="hidden w-full table-fixed text-left text-sm md:table">
            <thead className="bg-stone-50/70 text-xs text-stone-500">
              <tr>
                <th scope="col" className="w-1/4 px-6 py-2.5 font-medium">
                  Nombre
                </th>
                <th scope="col" className="px-6 py-2.5 font-medium">
                  Descripción
                </th>
                <th scope="col" className="w-36 px-6 py-2.5 text-right font-medium">
                  Acción
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {posts.map((post) => (
                <tr key={post.id} className="transition-colors hover:bg-stone-50/60">
                  <td className="px-6 py-3.5 align-top font-medium break-words text-stone-900">
                    {post.name}
                  </td>
                  <td className="px-6 py-3.5 align-top break-words text-stone-600">
                    {post.description}
                  </td>
                  <td className="px-4 py-2 text-right align-top">
                    <DeleteButton
                      post={post}
                      deleting={deletingId === post.id}
                      onDelete={(id) => void handleDelete(id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </>
  )
}
