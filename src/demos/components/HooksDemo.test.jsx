// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test } from 'vitest'
import { appName } from '../../config.js'
import HooksDemo from './HooksDemo.jsx'

afterEach(() => {
  cleanup()
})

test('muestra el contador y el campo en su estado inicial', () => {
  render(<HooksDemo />)

  expect(screen.getByRole('heading', { name: 'Ejemplo de hooks' })).toBeInTheDocument()
  expect(screen.getByText('Valor: 0')).toBeInTheDocument()
  expect(screen.getByRole('textbox', { name: 'Mensaje' })).toHaveValue('')
  expect(document.title).toBe(`Contador: 0 | ${appName}`)
})

test('actualiza el contador y el título, y restaura el título al salir', async () => {
  const user = userEvent.setup()
  document.title = 'Título anterior'
  const { unmount } = render(<HooksDemo />)

  await user.click(screen.getByRole('button', { name: 'Aumentar' }))
  expect(screen.getByText('Valor: 1')).toBeInTheDocument()
  expect(document.title).toBe(`Contador: 1 | ${appName}`)

  await user.click(screen.getByRole('button', { name: 'Disminuir' }))
  expect(screen.getByText('Valor: 0')).toBeInTheDocument()
  expect(document.title).toBe(`Contador: 0 | ${appName}`)

  unmount()
  expect(document.title).toBe('Título anterior')
})

test('refleja el texto escrito y enfoca el campo al pulsar el botón', async () => {
  const user = userEvent.setup()
  render(<HooksDemo />)
  const input = screen.getByRole('textbox', { name: 'Mensaje' })

  await user.type(input, 'Hola')
  expect(input).toHaveValue('Hola')
  expect(screen.getByText('Texto escrito: Hola')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Enfocar mensaje' }))
  expect(input).toHaveFocus()
})
