import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithMantine } from './test/render'
import App from './App'
import * as api from './api'
import type { Task } from './api'

vi.mock('./api')

function task(overrides: Partial<Task> = {}): Task {
  return {
    id: 1,
    title: 'buy milk',
    done: false,
    created_at: '2026-07-23T12:00:00',
    ...overrides,
  }
}

beforeEach(() => {
  vi.mocked(api.listTasks).mockResolvedValue([])
  vi.mocked(api.createTask).mockImplementation((title) =>
    Promise.resolve(task({ title })),
  )
})

describe('App', () => {
  it('renders the heading and add-task form', async () => {
    renderWithMantine(<App />)

    expect(screen.getByRole('heading', { name: 'Tasks' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('What needs doing?')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add task' })).toBeInTheDocument()
  })

  it('shows the empty state when there are no tasks', async () => {
    renderWithMantine(<App />)
    expect(await screen.findByText(/no tasks yet/i)).toBeInTheDocument()
  })

  it('renders tasks returned by the API', async () => {
    vi.mocked(api.listTasks).mockResolvedValue([
      task({ id: 1, title: 'walk dog' }),
      task({ id: 2, title: 'write tests' }),
    ])

    renderWithMantine(<App />)

    expect(await screen.findByText('walk dog')).toBeInTheDocument()
    expect(screen.getByText('write tests')).toBeInTheDocument()
  })

  it('creates a task when the form is submitted', async () => {
    const user = userEvent.setup()
    renderWithMantine(<App />)

    await user.type(screen.getByPlaceholderText('What needs doing?'), 'new task')
    await user.click(screen.getByRole('button', { name: 'Add task' }))

    await waitFor(() => expect(api.createTask).toHaveBeenCalledWith('new task'))
    expect(await screen.findByText('new task')).toBeInTheDocument()
  })
})
