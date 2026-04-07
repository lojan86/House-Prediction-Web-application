export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-badge">
          <span className="pulse" />
          AI-Powered Predictions
        </div>
        <h1>
          Predict House Prices<br />
          with <span className="gradient-text">Machine Learning</span>
        </h1>
        <p>
          Our advanced AI model analyzes 12 key property features to deliver accurate 
          market price predictions in seconds. Built on real housing market data.
        </p>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-value">545</div>
            <div className="hero-stat-label">Properties Analyzed</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">12</div>
            <div className="hero-stat-label">Key Features</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">~65%</div>
            <div className="hero-stat-label">R² Accuracy</div>
          </div>
        </div>
      </div>
    </section>
  )
}
