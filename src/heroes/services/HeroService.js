class HeroService {
    #heroes
    #nextId = 1

    constructor(initialHeroes = []) {
        this.#heroes = initialHeroes.map((hero) => ({ ...hero }))
    }

    list() {
        return this.#heroes.map((hero) => ({ ...hero }))
    }

    create({ name, power, description }) {
        if (typeof name !== 'string' || typeof power !== 'string' || typeof description !== 'string' ||
            !name.trim() || !power.trim() || !description.trim()) {
            throw new Error('Completa el nombre, el poder y la descripción del héroe.')
        }

        let id
        do {
            id = `hero-${this.#nextId++}`
        } while (this.#heroes.some((hero) => hero.id === id))

        const hero = {
            id,
            name: name.trim(),
            power: power.trim(),
            description: description.trim(),
            initials: Array.from(name.trim())[0].toLocaleUpperCase(),
            color: 'sky',
        }
        this.#heroes.push(hero)
        return { ...hero }
    }

    delete(id) {
        const index = this.#heroes.findIndex((hero) => hero.id === id)
        if (index === -1) {
            throw new Error('No se ha encontrado el héroe que quieres eliminar.')
        }
        this.#heroes.splice(index, 1)
    }
}

export default HeroService
