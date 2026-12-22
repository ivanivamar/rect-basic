import { useRef, useState } from 'react'
import './HeroForm.css'

const emptyForm = { name: '', power: '', description: '' }

function HeroForm({ onCreate }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const dialogRef = useRef(null)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const result = onCreate(form)
    if (result.ok) {
      dialogRef.current.close()
    } else {
      setError(result.message)
    }
  }

  function handleClose() {
    setForm(emptyForm)
    setError('')
  }

  return (
    <div className="hero-form-section">
      <button type="button" className="hero-dialog-open" onClick={() => dialogRef.current.showModal()}>
        Crear héroe
      </button>
      <dialog
        ref={dialogRef}
        className="hero-dialog"
        aria-labelledby="create-hero-title"
        onClose={handleClose}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            dialogRef.current.close()
          }
        }}
      >
        <h2 id="create-hero-title">Crear un héroe</h2>
        <form className="hero-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="hero-name">Nombre</label>
          <input id="hero-name" name="name" value={form.name} onChange={handleChange} required />
          <label htmlFor="hero-power">Poder</label>
          <input id="hero-power" name="power" value={form.power} onChange={handleChange} required />
          <label htmlFor="hero-description">Descripción</label>
          <textarea id="hero-description" name="description" value={form.description} onChange={handleChange} rows="3" required />
          {error && <p className="hero-form-error" role="alert">{error}</p>}
          <div className="hero-form-actions">
            <button type="submit">Crear héroe</button>
            <button type="button" className="hero-dialog-cancel" onClick={() => dialogRef.current.close()}>Cancelar</button>
          </div>
        </form>
      </dialog>
    </div>
  )
}

export default HeroForm
