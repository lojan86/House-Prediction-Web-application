import { useState } from 'react'

const defaultValues = {
  area: 5000,
  bedrooms: 3,
  bathrooms: 1,
  stories: 2,
  mainroad: 1,
  guestroom: 0,
  basement: 0,
  hotwaterheating: 0,
  airconditioning: 0,
  parking: 1,
  prefarea: 0,
  furnishingstatus: 1,
}

export default function PredictionForm({ onSubmit, loading }) {
  const [form, setForm] = useState(defaultValues)

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleToggle = (field) => {
    setForm(prev => ({ ...prev, [field]: prev[field] === 1 ? 0 : 1 }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="card-title">
        <span className="icon">✏️</span>
        Property Details
      </div>

      <div className="form-grid">
        {/* Area */}
        <div className="form-group">
          <label className="form-label">Area (sq ft)</label>
          <input
            id="input-area"
            type="number"
            className="form-input"
            value={form.area}
            onChange={e => handleChange('area', Number(e.target.value))}
            min="500"
            max="20000"
            placeholder="e.g. 5000"
          />
        </div>

        {/* Bedrooms */}
        <div className="form-group">
          <label className="form-label">Bedrooms</label>
          <select
            id="input-bedrooms"
            className="form-select"
            value={form.bedrooms}
            onChange={e => handleChange('bedrooms', Number(e.target.value))}
          >
            {[1,2,3,4,5,6].map(n => (
              <option key={n} value={n}>{n} {n === 1 ? 'Bedroom' : 'Bedrooms'}</option>
            ))}
          </select>
        </div>

        {/* Bathrooms */}
        <div className="form-group">
          <label className="form-label">Bathrooms</label>
          <select
            id="input-bathrooms"
            className="form-select"
            value={form.bathrooms}
            onChange={e => handleChange('bathrooms', Number(e.target.value))}
          >
            {[1,2,3,4].map(n => (
              <option key={n} value={n}>{n} {n === 1 ? 'Bathroom' : 'Bathrooms'}</option>
            ))}
          </select>
        </div>

        {/* Stories */}
        <div className="form-group">
          <label className="form-label">Stories</label>
          <select
            id="input-stories"
            className="form-select"
            value={form.stories}
            onChange={e => handleChange('stories', Number(e.target.value))}
          >
            {[1,2,3,4].map(n => (
              <option key={n} value={n}>{n} {n === 1 ? 'Story' : 'Stories'}</option>
            ))}
          </select>
        </div>

        {/* Parking */}
        <div className="form-group">
          <label className="form-label">Parking Spaces</label>
          <select
            id="input-parking"
            className="form-select"
            value={form.parking}
            onChange={e => handleChange('parking', Number(e.target.value))}
          >
            {[0,1,2,3].map(n => (
              <option key={n} value={n}>{n} {n === 1 ? 'Space' : 'Spaces'}</option>
            ))}
          </select>
        </div>

        {/* Furnishing Status */}
        <div className="form-group">
          <label className="form-label">Furnishing</label>
          <select
            id="input-furnishing"
            className="form-select"
            value={form.furnishingstatus}
            onChange={e => handleChange('furnishingstatus', Number(e.target.value))}
          >
            <option value={0}>Furnished</option>
            <option value={1}>Semi-Furnished</option>
            <option value={2}>Unfurnished</option>
          </select>
        </div>

        {/* Toggles */}
        <div className="form-group">
          <label className="form-label">Main Road Access</label>
          <div
            className={`toggle-group ${form.mainroad ? 'active' : ''}`}
            onClick={() => handleToggle('mainroad')}
          >
            <span className="toggle-label">{form.mainroad ? 'Yes' : 'No'}</span>
            <div className={`toggle-switch ${form.mainroad ? 'on' : ''}`} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Guest Room</label>
          <div
            className={`toggle-group ${form.guestroom ? 'active' : ''}`}
            onClick={() => handleToggle('guestroom')}
          >
            <span className="toggle-label">{form.guestroom ? 'Yes' : 'No'}</span>
            <div className={`toggle-switch ${form.guestroom ? 'on' : ''}`} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Basement</label>
          <div
            className={`toggle-group ${form.basement ? 'active' : ''}`}
            onClick={() => handleToggle('basement')}
          >
            <span className="toggle-label">{form.basement ? 'Yes' : 'No'}</span>
            <div className={`toggle-switch ${form.basement ? 'on' : ''}`} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Hot Water Heating</label>
          <div
            className={`toggle-group ${form.hotwaterheating ? 'active' : ''}`}
            onClick={() => handleToggle('hotwaterheating')}
          >
            <span className="toggle-label">{form.hotwaterheating ? 'Yes' : 'No'}</span>
            <div className={`toggle-switch ${form.hotwaterheating ? 'on' : ''}`} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Air Conditioning</label>
          <div
            className={`toggle-group ${form.airconditioning ? 'active' : ''}`}
            onClick={() => handleToggle('airconditioning')}
          >
            <span className="toggle-label">{form.airconditioning ? 'Yes' : 'No'}</span>
            <div className={`toggle-switch ${form.airconditioning ? 'on' : ''}`} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Preferred Area</label>
          <div
            className={`toggle-group ${form.prefarea ? 'active' : ''}`}
            onClick={() => handleToggle('prefarea')}
          >
            <span className="toggle-label">{form.prefarea ? 'Yes' : 'No'}</span>
            <div className={`toggle-switch ${form.prefarea ? 'on' : ''}`} />
          </div>
        </div>

        {/* Submit */}
        <div className="form-group full-width">
          <button id="btn-predict" type="submit" className="btn-predict" disabled={loading}>
            {loading ? (
              <><span className="spinner" /> Analyzing...</>
            ) : (
              '🔮 Predict Price'
            )}
          </button>
        </div>
      </div>
    </form>
  )
}
