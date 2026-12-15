import { afterEach, describe, expect, it, vi } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import reducer, { fetchHealth } from './healthSlice'

function makeStore() {
  return configureStore({ reducer: { health: reducer } })
}

function mockFetch(impl: () => Promise<Response>) {
  vi.stubGlobal('fetch', vi.fn(impl))
}

describe('healthSlice', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('starts idle', () => {
    expect(reducer(undefined, { type: 'init' })).toEqual({
      status: 'idle',
      backend: null,
      database: null,
    })
  })

  it('reports both ok when /health answers 200', async () => {
    mockFetch(async () =>
      Response.json({ status: 'ok', database: 'up' }, { status: 200 }),
    )
    const store = makeStore()
    await store.dispatch(fetchHealth())
    expect(store.getState().health).toEqual({
      status: 'done',
      backend: 'ok',
      database: 'ok',
    })
  })

  it('reports the database down when /health answers 503', async () => {
    mockFetch(async () =>
      Response.json({ status: 'error', database: 'down' }, { status: 503 }),
    )
    const store = makeStore()
    await store.dispatch(fetchHealth())
    expect(store.getState().health).toMatchObject({
      backend: 'ok',
      database: 'error',
    })
  })

  it('reports the backend down when the request fails', async () => {
    mockFetch(async () => {
      throw new TypeError('Failed to fetch')
    })
    const store = makeStore()
    await store.dispatch(fetchHealth())
    expect(store.getState().health).toMatchObject({
      backend: 'error',
      database: 'error',
    })
  })

  it('reports the backend down on a non-JSON error (proxy page)', async () => {
    mockFetch(async () => new Response('Bad Gateway', { status: 502 }))
    const store = makeStore()
    await store.dispatch(fetchHealth())
    expect(store.getState().health).toMatchObject({
      backend: 'error',
      database: 'error',
    })
  })
})
