import { useState } from 'react'
import { X } from 'lucide-react'
import { categories } from '../../data/eventData'
import Field from '../Field'

function PackageEditor({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    category: initial.category || 'Wedding',
    price: initial.price || 50000,
    duration: initial.duration || '',
    guests: initial.guests || '',
    image: initial.image || categories[0].image,
    status: initial.status || 'Active',
    description: initial.description || '',
    includes: initial.includes || ['Decor setup', 'Event coordinator'],
    id: initial.id,
    rating: initial.rating,
    bookings: initial.bookings,
  })

  return (
    <div className="modal-backdrop">
      <form
        className="modal"
        onSubmit={(event) => {
          event.preventDefault()
          onSave({ ...form, price: Number(form.price) })
        }}
      >
        <div className="panel-head">
          <h2>{form.id ? 'Edit Package' : 'Add Package'}</h2>
          <button className="icon-button" type="button" onClick={onCancel} aria-label="Close">
            <X size={19} />
          </button>
        </div>
        <div className="form-grid">
          <Field label="Title" value={form.title} onChange={(title) => setForm({ ...form, title })} required />
          <label className="field">
            <span>Category</span>
            <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
              {categories.map((item) => (
                <option key={item.name}>{item.name}</option>
              ))}
            </select>
          </label>
          <Field label="Price" type="number" value={form.price} onChange={(price) => setForm({ ...form, price })} required />
          <Field label="Duration" value={form.duration} onChange={(duration) => setForm({ ...form, duration })} />
          <Field label="Guests" value={form.guests} onChange={(guests) => setForm({ ...form, guests })} />
          <Field label="Image URL" value={form.image} onChange={(image) => setForm({ ...form, image })} />
        </div>
        <label className="field full">
          <span>Description</span>
          <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
        </label>
        <button className="button button-primary full" type="submit">
          Save Package
        </button>
      </form>
    </div>
  )
}

export default PackageEditor
