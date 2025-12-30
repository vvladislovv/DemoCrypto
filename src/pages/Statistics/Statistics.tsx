import { useWalletStore } from '@/store/walletStore'
import { Header } from '@/components/Header/Header'
import { Card } from '@/components/Card/Card'
import { TransactionsList } from '@/components/TransactionsList/TransactionsList'
import { formatCurrency } from '@/utils/format'
import './Statistics.css'

export const Statistics = () => {
  const { transactions, wallet, cryptoAssets, balanceHidden } = useWalletStore()

  const totalDeposits = transactions
    .filter((t) => t.type === 'deposit' || t.type === 'receive')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalWithdrawals = transactions
    .filter((t) => t.type === 'withdraw' || t.type === 'transfer')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalCryptoValue = cryptoAssets.reduce((sum, asset) => sum + asset.value, 0)

  const stats = [
    {
      label: 'Текущий баланс',
      value: balanceHidden ? '••••••' : formatCurrency(wallet.balance, wallet.currency),
      icon: '💰',
      color: 'var(--color-primary)',
    },
    {
      label: 'Всего пополнений',
      value: balanceHidden ? '••••••' : formatCurrency(totalDeposits, wallet.currency),
      icon: '➕',
      color: 'var(--color-success)',
    },
    {
      label: 'Всего выводов',
      value: balanceHidden ? '••••••' : formatCurrency(totalWithdrawals, wallet.currency),
      icon: '➖',
      color: 'var(--color-error)',
    },
    {
      label: 'Стоимость крипто',
      value: balanceHidden ? '••••••' : formatCurrency(totalCryptoValue, wallet.currency),
      icon: '₿',
      color: 'var(--color-warning)',
    },
  ]

  return (
    <div className="statistics">
      <Header title="Статистика" />
      
      <div className="statistics__content">
        <div className="statistics__grid">
          {stats.map((stat) => (
            <Card key={stat.label} className="statistics__card">
              <div className="statistics__card-icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="statistics__card-content">
                <div className="statistics__card-label">{stat.label}</div>
                <div className="statistics__card-value">{stat.value}</div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="statistics__crypto">
          <div className="statistics__crypto-title">Криптовалюты</div>
          <div className="statistics__crypto-list">
            {cryptoAssets.map((asset) => (
              <div key={asset.id} className="statistics__crypto-item">
                <div className="statistics__crypto-info">
                  <div className="statistics__crypto-symbol">{asset.symbol}</div>
                  <div className="statistics__crypto-name">{asset.name}</div>
                </div>
                <div className="statistics__crypto-details">
                  <div className="statistics__crypto-value">
                    {balanceHidden ? '••••••' : formatCurrency(asset.value, wallet.currency)}
                  </div>
                  <div
                    className={`statistics__crypto-change ${
                      asset.change24h >= 0
                        ? 'statistics__crypto-change--positive'
                        : 'statistics__crypto-change--negative'
                    }`}
                  >
                    {asset.change24h >= 0 ? '+' : ''}
                    {asset.change24h.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <TransactionsList limit={10} />
      </div>
    </div>
  )
}

