import { configureStore } from '@reduxjs/toolkit'
import { afterEach, describe, expect, it, vi } from 'vitest'
import healthReducer from '../health/healthSlice'
import reducer, {
  createPost,
  deletePost,
  fetchPosts,
  nameFilterChanged,
  selectFilteredPosts,
  type Post,
} from './postsSlice'

const post = (id: number, name: string): Post => ({
  id,
  name,
  description: `desc ${id}`,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
})

const makeStore = () =>
  configureStore({ reducer: { health: healthReducer, posts: reducer } })

describe('postsSlice', () => {
  const initial = reducer(undefined, { type: 'init' })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('starts idle and empty', () => {
    expect(initial).toEqual({
      items: [],
      status: 'idle',
      error: null,
      nameFilter: '',
    })
  })

  it('stores the fetched list', () => {
    const items = [post(1, 'POST 1')]
    const state = reducer(initial, fetchPosts.fulfilled(items, 'req'))
    expect(state.status).toBe('succeeded')
    expect(state.items).toEqual(items)
  })

  it('appends a created post and removes a deleted one', () => {
    let state = reducer(initial, fetchPosts.fulfilled([post(1, 'a')], 'r'))
    state = reducer(
      state,
      createPost.fulfilled(post(2, 'b'), 'r', { name: 'b', description: '' }),
    )
    expect(state.items.map((p) => p.id)).toEqual([1, 2])
    state = reducer(state, deletePost.fulfilled(post(1, 'a'), 'r', 1))
    expect(state.items.map((p) => p.id)).toEqual([2])
  })

  it('filters by name locally, ignoring case', () => {
    const posts = reducer(
      reducer(
        initial,
        fetchPosts.fulfilled([post(1, 'POST 1'), post(2, 'Otro')], 'r'),
      ),
      nameFilterChanged('post'),
    )
    const filtered = selectFilteredPosts({
      posts,
      health: { status: 'idle', backend: null, database: null },
    })
    expect(filtered.map((p) => p.id)).toEqual([1])
  })

  it('calls the list endpoint only once per load', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify([post(1, 'a')]), { status: 200 }),
    )
    vi.stubGlobal('fetch', fetchMock)
    const store = makeStore()
    await Promise.all([
      store.dispatch(fetchPosts()),
      store.dispatch(fetchPosts()),
    ])
    await store.dispatch(fetchPosts())
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(store.getState().posts.items).toHaveLength(1)
  })
})
