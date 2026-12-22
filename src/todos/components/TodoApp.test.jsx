// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test } from 'vitest'
import TodoApp from './TodoApp.jsx'

afterEach(() => {
  cleanup()
})

test('muestra la lista vacía y los contadores iniciales', () => {
  render(<TodoApp />)

  expect(screen.getByRole('heading', { name: 'Mis tareas' })).toBeInTheDocument()
  expect(screen.getByText('Todavía no hay tareas. Añade una para empezar.')).toBeInTheDocument()
  expect(screen.getByText('Pendientes: 0 · Completadas: 0')).toBeInTheDocument()
  expect(screen.getByRole('textbox', { name: 'Nueva tarea' })).toHaveValue('')
})

test('rechaza tareas vacías y elimina el error al escribir', async () => {
  const user = userEvent.setup()
  render(<TodoApp />)
  const input = screen.getByRole('textbox', { name: 'Nueva tarea' })

  await user.type(input, '   ')
  await user.click(screen.getByRole('button', { name: 'Añadir tarea' }))
  expect(screen.getByRole('alert')).toHaveTextContent('Escribe una tarea antes de añadirla.')
  expect(input).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByText('Pendientes: 0 · Completadas: 0')).toBeInTheDocument()

  await user.type(input, 'Comprar pan')
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Añadir tarea' }))
  expect(screen.getByRole('checkbox', { name: 'Comprar pan' })).not.toBeChecked()
  expect(input).toHaveValue('')
  expect(screen.getByText('Pendientes: 1 · Completadas: 0')).toBeInTheDocument()
})

test('actualiza los contadores al completar, desmarcar y eliminar tareas', async () => {
  const user = userEvent.setup()
  render(<TodoApp />)
  const input = screen.getByRole('textbox', { name: 'Nueva tarea' })
  const addButton = screen.getByRole('button', { name: 'Añadir tarea' })

  await user.type(input, 'Primera tarea')
  await user.click(addButton)
  await user.type(input, 'Segunda tarea')
  await user.click(addButton)
  expect(screen.getByText('Pendientes: 2 · Completadas: 0')).toBeInTheDocument()

  const firstTask = screen.getByRole('checkbox', { name: 'Primera tarea' })
  await user.click(firstTask)
  expect(firstTask).toBeChecked()
  expect(screen.getByText('Pendientes: 1 · Completadas: 1')).toBeInTheDocument()
  await user.click(firstTask)
  expect(firstTask).not.toBeChecked()
  expect(screen.getByText('Pendientes: 2 · Completadas: 0')).toBeInTheDocument()
  await user.click(firstTask)

  await user.click(screen.getByRole('button', { name: 'Eliminar Segunda tarea' }))
  expect(screen.queryByRole('checkbox', { name: 'Segunda tarea' })).not.toBeInTheDocument()
  expect(screen.getByText('Pendientes: 0 · Completadas: 1')).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Eliminar Primera tarea' }))
  expect(screen.getByText('Pendientes: 0 · Completadas: 0')).toBeInTheDocument()
  expect(screen.getByText('Todavía no hay tareas. Añade una para empezar.')).toBeInTheDocument()
})

test('mantiene independientes las tareas con el mismo nombre', async () => {
  const user = userEvent.setup()
  render(<TodoApp />)
  const input = screen.getByRole('textbox', { name: 'Nueva tarea' })
  const addButton = screen.getByRole('button', { name: 'Añadir tarea' })

  await user.type(input, 'Revisar')
  await user.click(addButton)
  await user.type(input, 'Revisar')
  await user.click(addButton)
  await user.click(screen.getAllByRole('checkbox', { name: 'Revisar' })[0])

  const tasks = screen.getAllByRole('checkbox', { name: 'Revisar' })
  expect(tasks[0]).toBeChecked()
  expect(tasks[1]).not.toBeChecked()
  await user.click(screen.getAllByRole('button', { name: 'Eliminar Revisar' })[0])
  expect(screen.getByRole('checkbox', { name: 'Revisar' })).not.toBeChecked()
  expect(screen.getByText('Pendientes: 1 · Completadas: 0')).toBeInTheDocument()
})
