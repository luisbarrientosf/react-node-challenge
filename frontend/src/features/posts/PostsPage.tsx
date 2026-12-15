import { useEffect } from 'react'
import { useAppDispatch } from '../../app/hooks'
import { PostFilter } from './PostFilter'
import { PostForm } from './PostForm'
import { PostList } from './PostList'
import { fetchPosts } from './postsSlice'

export function PostsPage() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    void dispatch(fetchPosts())
  }, [dispatch])

  return (
    <section className="posts">
      <PostFilter />
      <PostList />
      <PostForm />
    </section>
  )
}
