import { memo, useMemo } from 'react'
import { Card } from '@/components/Card/Card'
import { Chart } from '@/components/Chart/Chart'
import { formatCurrency } from '@/utils/format'
import { getCryptoChartData } from '@/utils/chartData'

interface AssetCardProps {
  asset: {
    id: string
    symbol: string
    name: string
    value: number
    amount: number
    change24h: number
  }
  currency: string
  balanceHidden: boolean
  chartColors: Record<string, string>
  onNavigate: (path: string) => void
}

export const AssetCard = memo(({ asset, currency, balanceHidden, chartColors, onNavigate }: AssetCardProps) => {
  const chartData = useMemo(() => getCryptoChartData(asset.symbol).slice(-7), [asset.symbol])
  const chartColor = chartColors[asset.symbol as keyof typeof chartColors] || '#6B46C1'

  return (
    <Card
      className="home__asset-card"
      onClick={() => onNavigate(`/asset/${asset.id}`)}
    >
      <div className="home__asset-header">
        <div className="home__asset-info">
          <div className="home__asset-symbol">{asset.symbol}</div>
          <div className="home__asset-name">{asset.name}</div>
        </div>
        <div
          className={`home__asset-change ${
            asset.change24h >= 0 ? 'home__asset-change--positive' : 'home__asset-change--negative'
          }`}
        >
          {asset.change24h >= 0 ? '+' : ''}
          {asset.change24h.toFixed(2)}%
        </div>
      </div>
      <div className="home__asset-chart">
        <Chart data={chartData} color={chartColor} height={80} />
      </div>
      <div className="home__asset-amount">
        {balanceHidden ? '••••••' : formatCurrency(asset.value, currency)}
      </div>
      <div className="home__asset-quantity">
        {balanceHidden ? '••••••' : `${asset.amount} ${asset.symbol}`}
      </div>
    </Card>
  )
})

AssetCard.displayName = 'AssetCard'


