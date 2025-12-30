import { useWalletStore } from '@/store/walletStore'
import { Header } from '@/components/Header/Header'
import { Card } from '@/components/Card/Card'
import { formatCurrency, formatTime, formatAddress } from '@/utils/format'
import { TRANSACTION_TYPES } from '@/utils/constants'
import './Transactions.css'

export const Transactions = () => {
  const { transactions } = useWalletStore()

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return '➕'
      case 'withdraw':
        return '➖'
      case 'transfer':
        return '➡️'
      case 'receive':
        return '⬅️'
      default:
        return '💸'
    }
  }

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'deposit':
      case 'receive':
        return 'var(--color-success)'
      case 'withdraw':
      case 'transfer':
        return 'var(--color-error)'
      default:
        return 'var(--color-text-secondary)'
    }
  }

  const groupedTransactions = transactions.reduce((acc, transaction) => {
    const date = new Date(transaction.timestamp).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
    
    if (!acc[date]) {
      acc[date] = []
    }
    acc[date].push(transaction)
    return acc
  }, {} as Record<string, typeof transactions>)

  return (
    <div className="transactions">
      <Header title="История транзакций" />
      
      <div className="transactions__content">
        {transactions.length === 0 ? (
          <Card className="transactions__empty">
            <div className="transactions__empty-icon">📝</div>
            <div className="transactions__empty-text">Нет транзакций</div>
            <div className="transactions__empty-subtext">
              Ваши транзакции будут отображаться здесь
            </div>
          </Card>
        ) : (
          Object.entries(groupedTransactions).map(([date, dateTransactions]) => (
            <div key={date} className="transactions__group">
              <div className="transactions__date">{date}</div>
              {dateTransactions.map((transaction) => (
                <Card key={transaction.id} className="transactions__item">
                  <div className="transactions__item-icon" style={{ color: getTransactionColor(transaction.type) }}>
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div className="transactions__item-content">
                    <div className="transactions__item-header">
                      <div className="transactions__item-title">
                        {TRANSACTION_TYPES[transaction.type as keyof typeof TRANSACTION_TYPES]}
                      </div>
                      <div
                        className="transactions__item-amount"
                        style={{ color: getTransactionColor(transaction.type) }}
                      >
                        {transaction.type === 'deposit' || transaction.type === 'receive' ? '+' : '-'}
                        {formatCurrency(transaction.amount, transaction.currency)}
                      </div>
                    </div>
                    <div className="transactions__item-details">
                      <div className="transactions__item-description">
                        {transaction.description}
                      </div>
                      {transaction.to && (
                        <div className="transactions__item-address">
                          К: {formatAddress(transaction.to)}
                        </div>
                      )}
                      {transaction.from && (
                        <div className="transactions__item-address">
                          От: {formatAddress(transaction.from)}
                        </div>
                      )}
                      <div className="transactions__item-time">
                        {formatTime(transaction.timestamp)}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  )
}


