import { useMemo } from 'react'
import './Chart.css'

interface ChartProps {
  data: Array<{ date: number; price: number; volume?: number }>
  color?: string
  height?: number
}

export const Chart = ({ data, color = '#6B46C1', height = 200 }: ChartProps) => {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return null
    }

    const width = 400
    const padding = 20
    const chartWidth = width - padding * 2
    const chartHeight = height - padding * 2

    const prices = data.map(d => d.price)
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)
    const priceRange = maxPrice - minPrice || 1

    const points = data.map((point, index) => {
      const x = padding + (index / (data.length - 1 || 1)) * chartWidth
      const y = padding + chartHeight - ((point.price - minPrice) / priceRange) * chartHeight
      return { x, y, price: point.price }
    })

    const pathData = points
      .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
      .join(' ')

    const areaPath = `${pathData} L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`

    return { pathData, areaPath, gradientId: color.replace('#', '') }
  }, [data, height, color])

  if (!data || data.length === 0) {
    return (
      <div className="chart" style={{ height: `${height}px` }}>
        <div className="chart__empty">Нет данных</div>
      </div>
    )
  }

  if (!chartData) return null

  return (
    <div className="chart" style={{ height: `${height}px` }}>
      <svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`gradient-${chartData.gradientId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={chartData.areaPath}
          fill={`url(#gradient-${chartData.gradientId})`}
          className="chart__area"
        />
        <path
          d={chartData.pathData}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="chart__line"
        />
      </svg>
    </div>
  )
}
