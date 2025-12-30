import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWalletStore } from '@/store/walletStore'
import { Header } from '@/components/Header/Header'
import { Card } from '@/components/Card/Card'
import { AssetCard } from '@/components/AssetCard/AssetCard'
import { TransactionsList } from '@/components/TransactionsList/TransactionsList'
import { formatCurrency, formatAddress } from '@/utils/format'
import {
  DepositIcon,
  WithdrawIcon,
  SendIcon,
  ReceiveIcon,
  SwapIcon,
} from '@/components/Icons/Icons'
import './Home.css'

export const Home = () => {
  const { wallet, cryptoAssets, initializeWallet, balanceHidden, toggleBalanceHidden } = useWalletStore()
  const navigate = useNavigate()

  useEffect(() => {
    initializeWallet()
  }, [initializeWallet])

  const topActions = useMemo(() => [
    { Icon: DepositIcon, label: 'Пополнить', path: '/deposit', color: '#10B981' },
    { Icon: WithdrawIcon, label: 'Вывести', path: '/withdraw', color: '#EF4444' },
    { Icon: SendIcon, label: 'Отправить', path: '/send', color: '#9333EA' },
  ], [])

  const bottomActions = useMemo(() => [
    { Icon: ReceiveIcon, label: 'Получить', path: '/receive', color: '#3B82F6' },
    { Icon: SwapIcon, label: 'Обменять', path: '/swap', color: '#F59E0B' },
  ], [])

  const topAssets = useMemo(() => cryptoAssets.slice(0, 3), [cryptoAssets])

  const chartColors = useMemo(() => ({
    BTC: '#F7931A',
    ETH: '#627EEA',
    SOL: '#9945FF',
    USDT: '#26A17B',
    BNB: '#F3BA2F',
    MATIC: '#8247E5',
    AVAX: '#E84142',
    DOGE: '#C2A633',
    XRP: '#000000',
    ADA: '#0033AD',
    DOT: '#E6007A',
    LINK: '#375BD2',
  }), [])

  return (
    <div className="home">
      <Header title="Кошелек" />
      
      <div className="home__content">
        <Card className="home__balance-card">
          <div className="home__balance-header">
            <div className="home__balance-label">Текущий баланс</div>
            <button 
              type="button"
              className="home__balance-toggle"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                toggleBalanceHidden()
              }}
              onMouseDown={(e) => e.preventDefault()}
              aria-label={balanceHidden ? 'Показать баланс' : 'Скрыть баланс'}
            >
              {balanceHidden ? '👁️' : '🙈'}
            </button>
          </div>
          <div className="home__balance-amount">
            {balanceHidden ? '••••••' : formatCurrency(wallet.balance, wallet.currency)}
          </div>
          <div className="home__balance-address">
            {formatAddress(wallet.address)}
          </div>
        </Card>

        <div className="home__actions-container">
          <div className="home__actions home__actions--top">
            {topActions.map((action) => {
              const IconComponent = action.Icon
              return (
                <button
                  key={action.path}
                  className="home__action-btn"
                  onClick={() => navigate(action.path)}
                  style={{ '--action-color': action.color } as React.CSSProperties}
                >
                  <div className="home__action-icon-wrapper" style={{ background: `${action.color}60`, borderColor: `${action.color}80` }}>
                    <IconComponent className="home__action-icon" size={32} style={{ color: action.color }} />
                  </div>
                  <span className="home__action-label">{action.label}</span>
                </button>
              )
            })}
          </div>

          <div className="home__actions home__actions--bottom">
            {bottomActions.map((action) => {
              const IconComponent = action.Icon
              return (
                <button
                  key={action.path}
                  className="home__action-btn"
                  onClick={() => navigate(action.path)}
                  style={{ '--action-color': action.color } as React.CSSProperties}
                >
                  <div className="home__action-icon-wrapper" style={{ background: `${action.color}60`, borderColor: `${action.color}80` }}>
                    <IconComponent className="home__action-icon" size={32} style={{ color: action.color }} />
                  </div>
                  <span className="home__action-label">{action.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="home__section">
          <h2 className="home__section-title">Топ активы</h2>
          <div className="home__assets">
            {topAssets.map((asset) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                currency={wallet.currency}
                balanceHidden={balanceHidden}
                chartColors={chartColors}
                onNavigate={navigate}
              />
            ))}
          </div>
        </div>

        <TransactionsList limit={5} />
      </div>
    </div>
  )
}

