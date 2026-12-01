import React from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import FeedbackForm from '../components/FeedbackForm'

// Mock the API
vi.mock('../lib/api', () => ({
  postFeedback: vi.fn(),
  getFeedback: vi.fn(),
}))

import { postFeedback, getFeedback } from '../lib/api'

describe('FeedbackForm', () => {
  const onPosted = vi.fn()
  const onBack = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders form with all fields', () => {
    render(<FeedbackForm onPosted={onPosted} onBack={onBack} />)
    expect(screen.getByText('LEAVE FEEDBACK')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Write something funny…')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /post feedback/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /← back/i })).toBeInTheDocument()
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
      expect(screen.getByRole('alert')).toHaveTextContent('Network error')
    })
  })

  it('surprise me button fills message', () => {
    render(<FeedbackForm onPosted={onPosted} onBack={onBack} />)
    fireEvent.click(screen.getByText(/surprise me/i))
    // Just verify the message is filled with something from FUNNY_STARTERS
    expect(screen.getByPlaceholderText('Write something funny…').value).toBeTruthy()
    expect(screen.getByPlaceholderText('Write something funny…').value.length).toBeGreaterThan(10)
  })

  it('honeypot field prevents submission', async () => {
    postFeedback.mockResolvedValue({})

    render(<FeedbackForm onPosted={onPosted} onBack={onBack} />)

    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: 'Test' } })
    fireEvent.change(screen.getByPlaceholderText('Write something funny…'), { target: { value: 'Hello' } })

    // Fill honeypot (simulating bot) - the trap input has aria-hidden and tabIndex=-1
    const trap = document.querySelector('input.trap')
    fireEvent.change(trap, { target: { value: 'bot' } })

    fireEvent.click(screen.getByRole('button', { name: /post feedback/i }))

    // Should call onPosted (pretend success) but NOT call postFeedback
    await waitFor(() => expect(onPosted).toHaveBeenCalled())
    expect(postFeedback).not.toHaveBeenCalled()
  })
})