import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { PostFilter } from './PostFilter'
import { PostForm } from './PostForm'
import { PostList } from './PostList'
import { fetchPosts, selectFilteredPosts } from './postsSlice'

export function PostsPage() {
  const dispatch = useAppDispatch()
  const total = useAppSelector((state) => state.posts.items.length)
  const shown = useAppSelector(selectFilteredPosts).length
  const loaded = useAppSelector((state) => state.posts.status === 'succeeded')

  useEffect(() => {
    void dispatch(fetchPosts())
  }, [dispatch])

  return (
    <section className="animate-enter space-y-6 sm:space-y-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Posts
          </h2>
          <p className="mt-1 text-sm text-stone-500">
            Crea, busca y elimina posts.
          </p>
        </div>
        {loaded && (
          <span className="rounded-full bg-stone-200/60 px-2.5 py-1 font-mono text-xs text-stone-600 tabular-nums">
            {shown === total ? total : `${shown} de ${total}`}
          </span>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
        <div className="border-b border-stone-200 p-3 sm:p-4">
          <PostFilter />
        </div>
        <PostList />
      </div>

      <PostForm />
    </section>
  )
}
