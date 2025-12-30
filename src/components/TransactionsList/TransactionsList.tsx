import { useMemo } from 'react'
import { useWalletStore } from '@/store/walletStore'
import { Card } from '@/components/Card/Card'
import { formatCurrency } from '@/utils/format'
import './TransactionsList.css'

interface TransactionsListProps {
  limit?: number
  showTitle?: boolean
}

export const TransactionsList = ({ limit, showTitle = true }: TransactionsListProps) => {
  const { transactions, balanceHidden } = useWalletStore()

  const displayTransactions = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => b.timestamp - a.timestamp)
    return limit ? sorted.slice(0, limit) : sorted
  }, [transactions, limit])

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return '⬇️'
      case 'withdraw':
        return '⬆️'
      case 'transfer':
        return '➡️'
      case 'receive':
        return '⬇️'
      case 'swap':
        return '🔄'
      default:
        return '📝'
    }
  }

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'deposit':
      case 'receive':
        return '#10B981' // Зеленый для пополнений
      case 'withdraw':
      case 'transfer':
        return '#EF4444' // Красный для выводов
      case 'swap':
        return '#F59E0B' // Оранжевый для обменов
      default:
        return '#6B46C1' // Фиолетовый по умолчанию
    }
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (days === 0) {
      return 'Сегодня'
    } else if (days === 1) {
      return 'Вчера'
    } else if (days < 7) {
      return `${days} дн. назад`
    } else {
      return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
    }
  }

  if (displayTransactions.length === 0) {
    return (
      <div className="transactions-list">
        {showTitle && (
          <h2 className="transactions-list__title">История транзакций</h2>
        )}
        <Card className="transactions-list__empty">
          <div className="transactions-list__empty-text">Нет транзакций</div>
        </Card>
      </div>
    )
  }

  return (
    <div className="transactions-list">
      {showTitle && (
        <h2 className="transactions-list__title">История транзакций</h2>
      )}
      <div className="transactions-list__items">
        {displayTransactions.map((transaction, index) => (
          <Card
            key={transaction.id}
            className="transactions-list__item"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="transactions-list__icon" style={{ background: `${getTransactionColor(transaction.type)}20`, color: getTransactionColor(transaction.type) }}>
              {getTransactionIcon(transaction.type)}
            </div>
            <div className="transactions-list__content">
              <div className="transactions-list__header">
                <div className="transactions-list__description">{transaction.description}</div>
                <div
                  className="transactions-list__amount"
                  style={{ color: getTransactionColor(transaction.type) }}
                >
                  {transaction.type === 'deposit' || transaction.type === 'receive' ? '+' : '-'}
                  {balanceHidden ? '••••••' : formatCurrency(transaction.amount, transaction.currency)}
                  {transaction.cryptoCurrency && ` ${transaction.cryptoCurrency}`}
                </div>
              </div>
              <div className="transactions-list__footer">
                <div className="transactions-list__date">{formatDate(transaction.timestamp)}</div>
                {transaction.network && (
                  <div className="transactions-list__network">{transaction.network}</div>
                )}
                <div className={`transactions-list__status transactions-list__status--${transaction.status}`}>
                  {transaction.status === 'completed' ? '✓ Выполнено' : transaction.status === 'pending' ? '⏳ В обработке' : '✗ Ошибка'}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

