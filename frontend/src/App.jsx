import { useState, useEffect } from 'react'
import PredictionForm from './components/PredictionForm'
import ResultCard from './components/ResultCard'
import ModelStats from './components/ModelStats'
import HeroSection from './components/HeroSection'
import './App.css'

const API_URL = import.meta.env.PROD ? '/api' : 'http://localhost:5000/api'

function App() {
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [modelInfo, setModelInfo] = useState(null)
  const [error, setError] = useState(null)
  const [showResult, setShowResult] = useState(false)

  useEffect(() => {
    fetchModelInfo()
  }, [])

  const fetchModelInfo = async () => {
    try {
      const res = await fetch(`${API_URL}/model-info`)
      const data = await res.json()
      if (data.success) {
        setModelInfo(data)
      }
    } catch (err) {
      console.error('Failed to fetch model info:', err)
    }
  }

  const handlePredict = async (formData) => {
    setLoading(true)
    setError(null)
    setShowResult(false)
    
    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      
      if (data.success) {
        setPrediction(data)
        setTimeout(() => setShowResult(true), 100)
      } else {
        setError(data.error || 'Prediction failed')
      }
    } catch (err) {
      setError('Could not connect to prediction server. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="bg-grid" />
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />
      <div className="bg-glow bg-glow-3" />
      
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <span className="logo-text">PriceVision<span className="logo-ai">AI</span></span>
          </div>
          <nav className="nav">
            <a href="#predict" className="nav-link">Predict</a>
            <a href="#stats" className="nav-link">Analytics</a>
            <a href="#about" className="nav-link">About</a>
          </nav>
        </div>
      </header>

      <main>
        <HeroSection />
        
        <section id="predict" className="section prediction-section">
          <div className="container">
            <div className="section-header">
              <span className="section-badge">🏠 Price Prediction</span>
              <h2 className="section-title">Estimate Your Property Value</h2>
              <p className="section-subtitle">
                Fill in the property details below and our AI model will predict the market price instantly
              </p>
            </div>
            
            <div className="prediction-layout">
              <PredictionForm onSubmit={handlePredict} loading={loading} dataStats={modelInfo?.dataset_stats} />
              <ResultCard prediction={prediction} show={showResult} error={error} loading={loading} />
            </div>
          </div>
        </section>

        <section id="stats" className="section stats-section">
          <div className="container">
            <div className="section-header">
              <span className="section-badge">📊 Model Analytics</span>
              <h2 className="section-title">Powered by Machine Learning</h2>
              <p className="section-subtitle">
                Trained on real housing market data with advanced regression algorithms
              </p>
            </div>
            <ModelStats modelInfo={modelInfo} />
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="container">
            <div className="about-card">
              <h2>About This Project</h2>
              <p>
                PriceVision AI uses a machine learning model trained on housing market data to predict 
                property prices based on key features like area, bedrooms, bathrooms, and various amenities. 
                The model analyzes patterns from 545 real property records to provide accurate price estimates.
              </p>
              <div className="tech-stack">
                <span className="tech-badge">React</span>
                <span className="tech-badge">Flask</span>
                <span className="tech-badge">scikit-learn</span>
                <span className="tech-badge">Python</span>
                <span className="tech-badge">Vite</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 PriceVision AI — House Price Prediction Model</p>
      </footer>
    </div>
  )
}

export default App
