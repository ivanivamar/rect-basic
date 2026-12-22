import { test } from 'vitest'
import assert from 'node:assert/strict'
import HeroService from './HeroService.js'

test('lista copias y crea héroes con identificadores únicos', () => {
  const initial = [{ id: 'hero-1', name: 'Inicial' }]
  const service = new HeroService(initial)
  initial[0].name = 'Modificado'
  const created = service.create({ name: ' Aurora ', power: ' Luz ', description: ' Protege ' })
  assert.equal(created.id, 'hero-2')
  assert.equal(created.name, 'Aurora')
  assert.equal(service.list()[0].name, 'Inicial')
  created.name = 'Modificado'
  const listed = service.list()
  listed[0].name = 'Modificado'
  assert.equal(service.list()[0].name, 'Inicial')
  assert.equal(service.list()[1].name, 'Aurora')
})

test('rechaza héroes incompletos sin modificar la colección', () => {
  const service = new HeroService()
  assert.throws(() => service.create({ name: ' ', power: 'Luz', description: 'Protege' }), /Completa/)
  assert.throws(() => service.create({ name: 'Aurora', power: '', description: 'Protege' }), /Completa/)
  assert.throws(() => service.create({ name: 'Aurora', power: 'Luz', description: ' ' }), /Completa/)
  assert.deepEqual(service.list(), [])
})

test('elimina el héroe solicitado e informa si no existe', () => {
  const service = new HeroService([{ id: 'uno', name: 'Uno' }, { id: 'dos', name: 'Dos' }])
  service.delete('uno')
  assert.deepEqual(service.list().map((hero) => hero.id), ['dos'])
  assert.throws(() => service.delete('uno'), /No se ha encontrado/)
  assert.equal(service.list().length, 1)
})
