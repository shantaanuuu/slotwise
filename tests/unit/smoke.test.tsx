import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../../src/App'

describe('App smoke test', () => {
  it('renders the SlotWise landing page', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: /scheduling made/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /open dashboard/i })[0]).toBeInTheDocument()
  })
})
