import { describe, expect, it } from 'vitest'
import reducer, { fetchHealth } from './healthSlice'

describe('healthSlice', () => {
  const initial = reducer(undefined, { type: 'init' })

  it('starts idle', () => {
    expect(initial).toEqual({ status: 'idle', data: null, error: null })
  })

  it('stores the response when the request succeeds', () => {
    const data = { status: 'ok', database: 'up' }
    const state = reducer(initial, fetchHealth.fulfilled(data, 'req'))
    expect(state).toEqual({ status: 'succeeded', data, error: null })
  })

  it('stores the error when the request fails', () => {
    const state = reducer(
      initial,
      fetchHealth.rejected(new Error('boom'), 'req'),
    )
    expect(state.status).toBe('failed')
    expect(state.error).toBe('boom')
  })
})
