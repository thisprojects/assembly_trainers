import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'

beforeEach(() => { window.location.hash = '' })

describe('hub', () => {
  it('shows a tile for each trainer', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /Z80 Trainer/ })).toHaveAttribute('href', '#/z80')
    expect(screen.getByRole('link', { name: /Game Boy Trainer/ })).toHaveAttribute('href', '#/gameboy')
    expect(screen.getByRole('link', { name: /6502 Trainer/ })).toHaveAttribute('href', '#/6502')
  })

  it('opens a trainer and returns home', async () => {
    window.location.hash = '#/gameboy'
    render(<App />)
    const home = await screen.findByRole('button', { name: /all trainers/i })
    await userEvent.click(home)
    await waitFor(() => expect(screen.getByRole('link', { name: /Z80 Trainer/ })).toBeInTheDocument())
  })
})
