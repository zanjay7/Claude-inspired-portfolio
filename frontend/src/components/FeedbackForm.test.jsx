import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import FeedbackForm from '../components/FeedbackForm'
import { postFeedback, getFeedback } from '../lib/api'

// Mock the API
vi.mock('../lib/api', () => ({
  postFeedback: vi.fn(),
  getFeedback: vi.fn(),
}))

describe('FeedbackForm', () => {
  const onPosted = vi.fn()
  const onBack = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders form with all fields', () => {
    render(<FeedbackForm onPosted={onPosted} onBack={onBack} />)
    expect(screen.getByText('LEAVE FEEDBACK')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Write something funny…')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /post feedback/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /back/i })).toBeInTheDocument()
  })

  it('validates name and message required', async () => {
    render(<FeedbackForm onPosted={onPosted} onBack={onBack} />)
    const submitBtn = screen.getByRole('button', { name: /post feedback/i })
    expect(submitBtn).toBeDisabled()

    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: 'Test' } })
    expect(submitBtn).toBeDisabled()

    fireEvent.change(screen.getByPlaceholderText('Write something funny…'), { target: { value: 'Hello' } })
    expect(submitBtn).not.toBeDisabled()
  })

  it('calls postFeedback on valid submit', async () => {
    postFeedback.mockResolvedValue({ id: 1, name: 'Test', message: 'Hello', avatar: 'crab', created_at: new Date().toISOString() })

    render(<FeedbackForm onPosted={onPosted} onBack={onBack} />)

    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: 'Test' } })
    fireEvent.change(screen.getByPlaceholderText('Write something funny…'), { target: { value: 'Hello' } })
    fireEvent.click(screen.getByRole('button', { name: /post feedback/i }))

    await waitFor(() => {
      expect(postFeedback).toHaveBeenCalledWith({
        name: 'Test',
        message: 'Hello',
        avatar: 'crab',
      })
    })
    await waitFor(() => expect(onPosted).toHaveBeenCalled())
  })

  it('shows error on API failure', async () => {
    postFeedback.mockRejectedValue(new Error('Network error'))

    render(<FeedbackForm onPosted={onPosted} onBack={onBack} />)

    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: 'Test' } })
    fireEvent.change(screen.getByPlaceholderText('Write something funny…'), { target: { value: 'Hello' } })
    fireEvent.click(screen.getByRole('button', { name: /post feedback/i }))

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Could not post. Try again.')
    })
  })

  it('surprise me button fills message', () => {
    render(<FeedbackForm onPosted={onPosted} onBack={onBack} />)
    fireEvent.click(screen.getByRole('button', { name: /surprise me/i }))
    expect(screen.getByPlaceholderText('Write something funny…')).toHaveValue(
      expect.stringMatching(/break|force|charisma|machine|crab|semicolons/i)
    )
  })

  it('honeypot field prevents submission', async () => {
    postFeedback.mockResolvedValue({})

    render(<FeedbackForm onPosted={onPosted} onBack={onBack} />)

    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: 'Test' } })
    fireEvent.change(screen.getByPlaceholderText('Write something funny…'), { target: { value: 'Hello' } })

    // Fill honeypot (simulating bot)
    const trap = screen.getByTestId('trap-input')
    fireEvent.change(trap, { target: { value: 'bot' } })

    fireEvent.click(screen.getByRole('button', { name: /post feedback/i }))

    // Should call onPosted (pretend success) but NOT call postFeedback
    await waitFor(() => expect(onPosted).toHaveBeenCalled())
    expect(postFeedback).not.toHaveBeenCalled()
  })
})

describe('api functions', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.clearAllMocks()
  })

  it('getFeedback parses paginated response', async () => {
    const mockData = {
      results: [
        { id: 1, name: 'A', message: '1', avatar: 'crab', created_at: '2024-01-01T00:00:00Z' },
        { id: 2, name: 'B', message: '2', avatar: 'cat', created_at: '2024-01-02T00:00:00Z' },
      ],
      count: 2,
    }
    global.fetch = vi.fn().mockResolvedValue({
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
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockData),
    })

    const { getFeedback } = await import('../lib/api')
    const items = await getFeedback()
    expect(items).toHaveLength(2)
  })

  it('postFeedback sends correct payload', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ id: 1, name: 'Test', message: 'Hi', avatar: 'crab', created_at: '2024-01-01T00:00:00Z' }),
    })

    const { postFeedback } = await import('../lib/api')
    const result = await postFeedback({ name: 'Test', message: 'Hi', avatar: 'crab' })
    expect(result.name).toBe('Test')
    expect(fetch).toHaveBeenCalledWith('/api/feedback/', expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ name: 'Test', message: 'Hi', avatar: 'crab' }),
    }))
  })
})