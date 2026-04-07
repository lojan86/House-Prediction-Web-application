const furnishingLabels = { 0: 'Furnished', 1: 'Semi-Furnished', 2: 'Unfurnished' }

export default function ResultCard({ prediction, show, error, loading }) {
  if (error) {
    return (
      <div className="card result-card">
        <div className="card-title">
          <span className="icon">⚠️</span>
          Error
        </div>
        <div className="error-message">{error}</div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="card result-card">
        <div className="card-title">
          <span className="icon">⏳</span>
          Analyzing...
        </div>
        <div className="result-placeholder">
          <div className="skeleton" style={{ height: 60, width: '80%', margin: '0 auto 16px' }} />
          <div className="skeleton" style={{ height: 20, width: '50%', margin: '0 auto 8px' }} />
          <div className="skeleton" style={{ height: 20, width: '60%', margin: '0 auto' }} />
        </div>
      </div>
    )
  }

  if (!prediction || !show) {
    return (
      <div className="card result-card">
        <div className="card-title">
          <span className="icon">💰</span>
          Predicted Price
        </div>
        <div className="result-placeholder">
          <div className="icon">🏠</div>
          <p>Configure property details and click<br />"Predict Price" to see the estimate</p>
        </div>
      </div>
    )
  }

  const features = prediction.input_features

  return (
    <div className="card result-card">
      <div className="card-title">
        <span className="icon">💰</span>
        Predicted Price
      </div>
      <div className="result-content">
        <div className="price-display">
          <div className="price-label">Estimated Market Value</div>
          <div className="price-value">{prediction.formatted_price}</div>
        </div>

        <div className="price-divider" />

        <div className="feature-summary">
          <div className="feature-item">
            <span className="label">Area</span>
            <span className="value">{features.area?.toLocaleString()} sq ft</span>
          </div>
          <div className="feature-item">
            <span className="label">Bedrooms</span>
            <span className="value">{features.bedrooms}</span>
          </div>
          <div className="feature-item">
            <span className="label">Bathrooms</span>
            <span className="value">{features.bathrooms}</span>
          </div>
          <div className="feature-item">
            <span className="label">Stories</span>
            <span className="value">{features.stories}</span>
          </div>
          <div className="feature-item">
            <span className="label">Parking</span>
            <span className="value">{features.parking}</span>
          </div>
          <div className="feature-item">
            <span className="label">Furnishing</span>
            <span className="value">{furnishingLabels[features.furnishingstatus]}</span>
          </div>
          <div className="feature-item">
            <span className="label">Main Road</span>
            <span className="value">{features.mainroad ? '✔' : '✘'}</span>
          </div>
          <div className="feature-item">
            <span className="label">AC</span>
            <span className="value">{features.airconditioning ? '✔' : '✘'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
