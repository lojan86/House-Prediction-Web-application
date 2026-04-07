export default function ModelStats({ modelInfo }) {
  if (!modelInfo) {
    return (
      <div className="stats-grid">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="stat-card">
            <div className="skeleton" style={{ width: 48, height: 48, borderRadius: '50%', margin: '0 auto 12px' }} />
            <div className="skeleton" style={{ width: '60%', height: 28, margin: '0 auto 8px' }} />
            <div className="skeleton" style={{ width: '80%', height: 14, margin: '0 auto' }} />
          </div>
        ))}
      </div>
    )
  }

  const { metrics, dataset_stats } = modelInfo

  const stats = [
    {
      icon: '📊',
      value: (metrics.r2_score * 100).toFixed(1) + '%',
      label: 'R² Score',
      sub: 'Model Accuracy',
    },
    {
      icon: '📈',
      value: metrics.rmse ? `₹${(metrics.rmse).toLocaleString()}` : '—',
      label: 'RMSE',
      sub: 'Root Mean Squared Error',
    },
    {
      icon: '🏘️',
      value: dataset_stats.total_records?.toLocaleString(),
      label: 'Training Data',
      sub: 'Property Records',
    },
    {
      icon: '🔢',
      value: metrics.features?.length || 12,
      label: 'Features',
      sub: 'Input Variables',
    },
    {
      icon: '💵',
      value: `₹${(dataset_stats.price_min / 100000).toFixed(1)}L`,
      label: 'Min Price',
      sub: `to ₹${(dataset_stats.price_max / 10000000).toFixed(1)}Cr`,
    },
    {
      icon: '📐',
      value: `${dataset_stats.area_min?.toLocaleString()}`,
      label: 'Min Area (sq ft)',
      sub: `to ${dataset_stats.area_max?.toLocaleString()} sq ft`,
    },
  ]

  return (
    <div className="stats-grid">
      {stats.map((stat, i) => (
        <div key={i} className="stat-card" style={{ animationDelay: `${i * 0.1}s` }}>
          <div className="stat-icon">{stat.icon}</div>
          <div className="stat-value">{stat.value}</div>
          <div className="stat-label">{stat.label}</div>
          {stat.sub && <div className="stat-sub">{stat.sub}</div>}
        </div>
      ))}
    </div>
  )
}
