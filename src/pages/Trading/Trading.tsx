import { useState, useEffect, useMemo, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useWalletStore } from '@/store/walletStore'
import { Header } from '@/components/Header/Header'
import { Card } from '@/components/Card/Card'
import { Chart } from '@/components/Chart/Chart'
import { Button } from '@/components/Button/Button'
import { TransactionsList } from '@/components/TransactionsList/TransactionsList'
import { formatCurrency } from '@/utils/format'
import { getCryptoChartData } from '@/utils/chartData'
import { validateAmount } from '@/utils/validation'
import { storageService } from '@/utils/storage'
import './Trading.css'

export const Trading = () => {
  const { cryptoId } = useParams<{ cryptoId?: string }>()
  const navigate = useNavigate()
  const { wallet, cryptoAssets, initializeWallet } = useWalletStore()
  const [selectedCrypto, setSelectedCrypto] = useState<string>('btc')
  const [buyAmount, setBuyAmount] = useState('')
  const [sellAmount, setSellAmount] = useState('')
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy')
  const [timeframe, setTimeframe] = useState<'1M' | '3M' | '1Y'>('1M')

  useEffect(() => {
    initializeWallet()
  }, [initializeWallet])

  useEffect(() => {
    if (cryptoAssets.length > 0) {
      if (cryptoId && cryptoAssets.some(a => a.id === cryptoId)) {
        setSelectedCrypto(cryptoId)
      } else if (cryptoId) {
        // Если передан неверный cryptoId, перенаправляем на первый доступный
        navigate(`/asset/${cryptoAssets[0].id}`, { replace: true })
      } else {
        setSelectedCrypto(cryptoAssets[0].id)
      }
    }
  }, [cryptoId, cryptoAssets, navigate])

  const selectedAsset = useMemo(() => 
    cryptoAssets.find(a => a.id === selectedCrypto) || cryptoAssets[0],
    [cryptoAssets, selectedCrypto]
  )

  const chartData = useMemo(() => {
    if (!selectedAsset) return []
    const days = timeframe === '1M' ? 30 : timeframe === '3M' ? 90 : 365
    return getCryptoChartData(selectedAsset.symbol, days)
  }, [selectedAsset, timeframe])

  const chartColors: Record<string, string> = useMemo(() => ({
    btc: '#F7931A',
    eth: '#627EEA',
    sol: '#9945FF',
    usdt: '#26A17B',
    bnb: '#F3BA2F',
    matic: '#8247E5',
    avax: '#E84142',
    doge: '#C2A633',
    xrp: '#000000',
    ada: '#0033AD',
    dot: '#E6007A',
    link: '#375BD2',
  }), [])

  const chartColor = useMemo(() => 
    chartColors[selectedCrypto] || '#6B46C1',
    [chartColors, selectedCrypto]
  )

  const pricePerUnit = useMemo(() => {
    if (!selectedAsset) return 0
    return selectedAsset.value / selectedAsset.amount
  }, [selectedAsset])

  const handleBuy = useCallback(() => {
    setError('')
    
    if (!buyAmount || buyAmount.trim().length === 0) {
      setError('Введите сумму для покупки')
      return
    }

    const amountError = validateAmount(buyAmount, 0.01, undefined, wallet.balance)
    if (amountError) {
      setError(amountError)
      return
    }

    const amount = parseFloat(buyAmount)
    if (amount > wallet.balance) {
      setError('Недостаточно средств для покупки')
      return
    }

    const cryptoAmount = amount / pricePerUnit

    try {
      const { cryptoAssets, wallet: currentWallet } = useWalletStore.getState()
      const asset = cryptoAssets.find(a => a.id === selectedCrypto)
      
      if (!asset) {
        setError('Криптовалюта не найдена')
        return
      }

      // Обновляем количество криптовалюты
      const updatedAssets = cryptoAssets.map(a =>
        a.id === selectedCrypto
          ? { 
              ...a, 
              amount: a.amount + cryptoAmount,
              value: (a.amount + cryptoAmount) * pricePerUnit
            }
          : a
      )

      // Обновляем общий баланс кошелька (сумма всех активов)
      const totalCryptoValue = updatedAssets.reduce((sum, a) => sum + a.value, 0)
      
      useWalletStore.setState({
        wallet: { ...currentWallet, balance: totalCryptoValue },
        cryptoAssets: updatedAssets
      })

      // Сохраняем в localStorage
      const state = useWalletStore.getState()
      storageService.save({
        wallet: state.wallet,
        transactions: state.transactions,
        cryptoAssets: state.cryptoAssets,
        profile: state.profile,
      })

      // Добавляем транзакцию
      useWalletStore.getState().addTransaction({
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type: 'deposit',
        amount: cryptoAmount,
        currency: currentWallet.currency,
        cryptoCurrency: asset.symbol,
        description: `Покупка ${cryptoAmount.toFixed(8)} ${asset.symbol}`,
        timestamp: Date.now(),
        status: 'completed',
      })

      alert(`Покупка ${cryptoAmount.toFixed(8)} ${asset.symbol} выполнена успешно!`)
      setBuyAmount('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка покупки')
    }
  }, [buyAmount, pricePerUnit, selectedCrypto, wallet.balance])

  const handleSell = useCallback(() => {
    setError('')
    
    if (!sellAmount || sellAmount.trim().length === 0) {
      setError('Введите количество для продажи')
      return
    }

    const amountError = validateAmount(sellAmount, 0.00000001)
    if (amountError) {
      setError(amountError)
      return
    }

    const cryptoAmount = parseFloat(sellAmount)

    try {
      const { cryptoAssets, wallet: currentWallet } = useWalletStore.getState()
      const asset = cryptoAssets.find(a => a.id === selectedCrypto)
      
      if (!asset) {
        setError('Криптовалюта не найдена')
        return
      }

      if (asset.amount < cryptoAmount) {
        setError('Недостаточно криптовалюты для продажи')
        return
      }

      // Обновляем количество криптовалюты
      const updatedAssets = cryptoAssets.map(a =>
        a.id === selectedCrypto
          ? { 
              ...a, 
              amount: a.amount - cryptoAmount,
              value: (a.amount - cryptoAmount) * pricePerUnit
            }
          : a
      )

      // Обновляем общий баланс кошелька (сумма всех активов)
      const totalCryptoValue = updatedAssets.reduce((sum, a) => sum + a.value, 0)
      
      useWalletStore.setState({
        wallet: { ...currentWallet, balance: totalCryptoValue },
        cryptoAssets: updatedAssets
      })

      // Сохраняем в localStorage
      const state = useWalletStore.getState()
      storageService.save({
        wallet: state.wallet,
        transactions: state.transactions,
        cryptoAssets: state.cryptoAssets,
        profile: state.profile,
      })

      // Добавляем транзакцию
      useWalletStore.getState().addTransaction({
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type: 'withdraw',
        amount: cryptoAmount,
        currency: currentWallet.currency,
        cryptoCurrency: asset.symbol,
        description: `Продажа ${cryptoAmount.toFixed(8)} ${asset.symbol}`,
        timestamp: Date.now(),
        status: 'completed',
      })

      alert(`Продажа ${cryptoAmount.toFixed(8)} ${asset.symbol} выполнена успешно!`)
      setSellAmount('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка продажи')
    }
  }, [sellAmount, pricePerUnit, selectedCrypto])

  if (!selectedAsset || cryptoAssets.length === 0) {
    return (
      <div className="trading">
        <Header title="Торговля" showBack />
        <div className="trading__content">
          <Card>
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-secondary)' }}>
              Загрузка данных...
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="trading">
      <Header title={`${selectedAsset?.symbol || 'Торговля'}`} showBack />
      
      <div className="trading__content">
        {selectedAsset && (
          <>
            <Card className="trading__price-card">
              <div className="trading__price-header">
                <div className="trading__price-info">
                  <div className="trading__price-symbol">{selectedAsset.symbol}</div>
                  <div className="trading__price-name">{selectedAsset.name}</div>
                </div>
                <div className="trading__price-value">
                  {formatCurrency(selectedAsset.value, wallet.currency)}
                </div>
              </div>
              <div className="trading__price-change">
                <span
                  className={`trading__price-change-value ${
                    selectedAsset.change24h >= 0
                      ? 'trading__price-change-value--positive'
                      : 'trading__price-change-value--negative'
                  }`}
                >
                  {selectedAsset.change24h >= 0 ? '+' : ''}
                  {selectedAsset.change24h.toFixed(2)}%
                </span>
                <span className="trading__price-change-label">за 24ч</span>
              </div>
            </Card>

            <Card className="trading__chart-card">
              <div className="trading__chart-header">
                <div className="trading__chart-title">
                  График цены ({timeframe === '1M' ? '30 дней' : timeframe === '3M' ? '90 дней' : '365 дней'})
                </div>
                <div className="trading__chart-periods">
                  <button
                    className={`trading__period-btn ${timeframe === '1M' ? 'trading__period-btn--active' : ''}`}
                    onClick={() => setTimeframe('1M')}
                  >
                    1M
                  </button>
                  <button
                    className={`trading__period-btn ${timeframe === '3M' ? 'trading__period-btn--active' : ''}`}
                    onClick={() => setTimeframe('3M')}
                  >
                    3M
                  </button>
                  <button
                    className={`trading__period-btn ${timeframe === '1Y' ? 'trading__period-btn--active' : ''}`}
                    onClick={() => setTimeframe('1Y')}
                  >
                    1Y
                  </button>
                </div>
              </div>
              <Chart data={chartData} color={chartColor} height={250} />
            </Card>

            <div className="trading__stats-grid">
              <Card className="trading__stat-card">
                <div className="trading__stat-label">Объем 24ч</div>
                <div className="trading__stat-value">
                  {wallet.currency === 'RUB' ? '₽2.4 трлн' : '$2.4B'}
                </div>
              </Card>
              <Card className="trading__stat-card">
                <div className="trading__stat-label">Рыночная капитализация</div>
                <div className="trading__stat-value">
                  {wallet.currency === 'RUB' ? '₽850 трлн' : '$850B'}
                </div>
              </Card>
              <Card className="trading__stat-card">
                <div className="trading__stat-label">Макс. цена (24ч)</div>
                <div className="trading__stat-value">
                  {formatCurrency(selectedAsset.value * 1.05, wallet.currency)}
                </div>
              </Card>
              <Card className="trading__stat-card">
                <div className="trading__stat-label">Мин. цена (24ч)</div>
                <div className="trading__stat-value">
                  {formatCurrency(selectedAsset.value * 0.95, wallet.currency)}
                </div>
              </Card>
            </div>

            <Card className="trading__trade-card">
              <div className="trading__tabs">
                <button
                  className={`trading__tab ${activeTab === 'buy' ? 'trading__tab--active' : ''}`}
                  onClick={() => {
                    setActiveTab('buy')
                    setError('')
                  }}
                >
                  Купить
                </button>
                <button
                  className={`trading__tab ${activeTab === 'sell' ? 'trading__tab--active' : ''}`}
                  onClick={() => {
                    setActiveTab('sell')
                    setError('')
                  }}
                >
                  Продать
                </button>
              </div>

              {activeTab === 'buy' && (
                <div className="trading__trade-form">
                  <div className="trading__form-group">
                    <label className="trading__form-label">Сумма в {wallet.currency}</label>
                    <div className="trading__input-wrapper">
                      <input
                        type="number"
                        className="trading__input"
                        placeholder="0.00"
                        value={buyAmount}
                        onChange={(e) => {
                          setBuyAmount(e.target.value)
                          setError('')
                        }}
                        step="0.01"
                      />
                      <span className="trading__input-currency">{wallet.currency}</span>
                    </div>
                    {buyAmount && parseFloat(buyAmount) > 0 && (
                      <div className="trading__form-hint">
                        Получите: {(parseFloat(buyAmount) / pricePerUnit).toFixed(8)} {selectedAsset.symbol}
                      </div>
                    )}
                  </div>
                  <div className="trading__balance-info">
                    <span className="trading__balance-label">Доступно:</span>
                    <span className="trading__balance-value">{formatCurrency(wallet.balance, wallet.currency)}</span>
                  </div>
                  {error && <div className="trading__error">{error}</div>}
                  <Button
                    fullWidth
                    size="large"
                    onClick={handleBuy}
                    disabled={!buyAmount || parseFloat(buyAmount) <= 0 || !!error}
                    style={{ background: '#10B981' }}
                  >
                    Купить {selectedAsset.symbol}
                  </Button>
                </div>
              )}

              {activeTab === 'sell' && (
                <div className="trading__trade-form">
                  <div className="trading__form-group">
                    <label className="trading__form-label">Количество {selectedAsset.symbol}</label>
                    <div className="trading__input-wrapper">
                      <input
                        type="number"
                        className="trading__input"
                        placeholder="0.00"
                        value={sellAmount}
                        onChange={(e) => {
                          setSellAmount(e.target.value)
                          setError('')
                        }}
                        step="0.00000001"
                      />
                      <span className="trading__input-currency">{selectedAsset.symbol}</span>
                    </div>
                    {sellAmount && parseFloat(sellAmount) > 0 && (
                      <div className="trading__form-hint">
                        Получите: {formatCurrency(parseFloat(sellAmount) * pricePerUnit, wallet.currency)}
                      </div>
                    )}
                  </div>
                  <div className="trading__balance-info">
                    <span className="trading__balance-label">Доступно:</span>
                    <span className="trading__balance-value">{selectedAsset.amount.toFixed(8)} {selectedAsset.symbol}</span>
                  </div>
                  {error && <div className="trading__error">{error}</div>}
                  <Button
                    fullWidth
                    size="large"
                    onClick={handleSell}
                    disabled={!sellAmount || parseFloat(sellAmount) <= 0 || !!error}
                    style={{ background: '#EF4444' }}
                  >
                    Продать {selectedAsset.symbol}
                  </Button>
                </div>
              )}
            </Card>

            <TransactionsList limit={3} />
          </>
        )}
      </div>
    </div>
  )
}


