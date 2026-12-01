import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

describe('api functions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    global.fetch = vi.fn()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('getFeedback parses paginated response', async () => {
    const mockData = {
      results: [
        { id: 1, name: 'A', message: '1', avatar: 'crab', created_at: '2024-01-01T00:00:00Z' },
        { id: 2, name: 'B', message: '2', avatar: 'cat', created_at: '2024-01-02T00:00:00Z' },
      ],
      count: 2,
    }
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockData),
    })

    const { getFeedback } = await import('../lib/api')
    const items = await getFeedback()
    expect(items).toHaveLength(2)
    expect(items[0].name).toBe('A') // oldest first
    expect(items[1].name).toBe('B')
  })

  it('getFeedback parses plain array response', async () => {
    const mockData = [
      { id: 1, name: 'A', message: '1', avatar: 'crab', created_at: '2024-01-01T00:00:00Z' },
      { id: 2, name: 'B', message: '2', avatar: 'cat', created_at: '2024-01-02T00:00:00Z' },
    ]
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockData),
    })

    const { getFeedback } = await import('../lib/api')
    const items = await getFeedback()
    expect(items).toHaveLength(2)
  })

  it('postFeedback sends correct payload', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ id: 1, name: 'Test', message: 'Hi', avatar: 'crab', created_at: '2024-01-01T00:00:00Z' }),
    })

    const { postFeedback } = await import('../lib/api')
    const result = await postFeedback({ name: 'Test', message: 'Hi', avatar: 'crab' })
    expect(result.name).toBe('Test')
    expect(global.fetch).toHaveBeenCalledWith('/api/feedback/', expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ name: 'Test', message: 'Hi', avatar: 'crab' }),
    }))
  })
})