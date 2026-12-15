import {
  createAsyncThunk,
  createSelector,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit'
import { apiFetch } from '../../api/client'
import type { RootState } from '../../app/store'

export interface Post {
  id: number
  name: string
  description: string
  createdAt: string
  updatedAt: string
}

export interface NewPost {
  name: string
  description: string
}

export interface PostsState {
  items: Post[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  nameFilter: string
}

const initialState: PostsState = {
  items: [],
  status: 'idle',
  error: null,
  nameFilter: '',
}

// The list endpoint must be called once per page load, so the thunk
// skips itself if a request already started (e.g. StrictMode re-runs effects).
export const fetchPosts = createAsyncThunk(
  'posts/fetchAll',
  () => apiFetch<Post[]>('/posts'),
  {
    condition: (_arg, { getState }) =>
      (getState() as RootState).posts.status === 'idle',
  },
)

export const createPost = createAsyncThunk('posts/create', (post: NewPost) =>
  apiFetch<Post>('/posts', { method: 'POST', body: JSON.stringify(post) }),
)

export const deletePost = createAsyncThunk('posts/delete', (id: number) =>
  apiFetch<Post>(`/posts/${id}`, { method: 'DELETE' }),
)

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    nameFilterChanged(state, action: PayloadAction<string>) {
      state.nameFilter = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Unknown error'
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload.id)
      })
  },
})

export const { nameFilterChanged } = postsSlice.actions

const selectPosts = (state: RootState) => state.posts.items
const selectNameFilter = (state: RootState) => state.posts.nameFilter

export const selectFilteredPosts = createSelector(
  [selectPosts, selectNameFilter],
  (posts, filter) => {
    const term = filter.trim().toLowerCase()
    if (!term) return posts
    return posts.filter((p) => p.name.toLowerCase().includes(term))
  },
)

export default postsSlice.reducer
