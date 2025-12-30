import { useState, useEffect, useMemo, useCallback } from 'react'
import { useWalletStore } from '@/store/walletStore'
import { Header } from '@/components/Header/Header'
import { Card } from '@/components/Card/Card'
import { Button } from '@/components/Button/Button'
import { TransactionsList } from '@/components/TransactionsList/TransactionsList'
import { validateAmount } from '@/utils/validation'
import { getBestRate, getExchangeRate } from '@/utils/exchangeRates'
import './Swap.css'

export const Swap = () => {
  const { wallet, cryptoAssets } = useWalletStore()
  const [fromAmount, setFromAmount] = useState('')
  const [fromCurrency, setFromCurrency] = useState<'USD' | 'RUB' | string>(wallet.currency)
  const [toCurrency, setToCurrency] = useState<'USD' | 'RUB' | string>('BTC')
  const [error, setError] = useState('')

  useEffect(() => {
    // Обновляем валюту при изменении валюты кошелька
    if (fromCurrency === 'USD' || fromCurrency === 'RUB') {
      setFromCurrency(wallet.currency)
    }
  }, [wallet.currency, fromCurrency])

  const availableCurrencies = useMemo(() => [
    { value: wallet.currency, label: wallet.currency, icon: wallet.currency === 'USD' ? '$' : '₽' },
    ...cryptoAssets.map(asset => ({
      value: asset.symbol,
      label: asset.symbol,
      icon: asset.symbol,
    })),
  ], [cryptoAssets, wallet.currency])

  const bestRate = useMemo(() => getBestRate(fromCurrency, toCurrency), [fromCurrency, toCurrency])
  const exchangeRate = useMemo(() => getExchangeRate(fromCurrency, toCurrency), [fromCurrency, toCurrency])

  const toAmount = useMemo(() => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) return ''
    const amount = parseFloat(fromAmount)
    return (amount * exchangeRate).toFixed(8)
  }, [fromAmount, exchangeRate])

  const handleSwap = useCallback(() => {
    setError('')

    if (!fromAmount || fromAmount.trim().length === 0) {
      setError('Введите сумму для обмена')
      return
    }

    const amountError = validateAmount(fromAmount, 0.0001)
    if (amountError) {
      setError(amountError)
      return
    }

    if (fromCurrency === toCurrency) {
      setError('Выберите разные валюты для обмена')
      return
    }

    // Здесь можно добавить логику обмена
    alert(`Обмен ${fromAmount} ${fromCurrency} на ${toAmount} ${toCurrency} выполнен!`)
    setFromAmount('')
  }, [fromAmount, fromCurrency, toCurrency, toAmount])

  const swapCurrencies = useCallback(() => {
    const temp = fromCurrency
    setFromCurrency(toCurrency)
    setToCurrency(temp)
    setFromAmount('')
  }, [fromCurrency, toCurrency])

  return (
    <div className="swap">
      <Header title="Обменять" showBack />
      
      <div className="swap__content">
        <Card className="swap__rate-card">
          <div className="swap__rate-info">
            <div className="swap__rate-label">Курс обмена</div>
            <div className="swap__rate-value">
              1 {fromCurrency} = {exchangeRate.toFixed(8)} {toCurrency}
            </div>
            <div className="swap__rate-provider">
              Лучший курс: {bestRate.provider}
            </div>
          </div>
        </Card>

        <Card className="swap__card">
          <div className="swap__section">
            <label className="swap__label">Отдаете</label>
            <div className="swap__input-group">
              <input
                type="number"
                className="swap__input"
                placeholder="0.00"
                value={fromAmount}
                onChange={(e) => {
                  setFromAmount(e.target.value)
                  setError('')
                }}
                step="0.00000001"
              />
              <select
                className="swap__select"
                value={fromCurrency}
                onChange={(e) => {
                  setFromCurrency(e.target.value as 'USD' | 'RUB' | string)
                  setFromAmount('')
                }}
              >
                {availableCurrencies.map((currency) => (
                  <option key={currency.value} value={currency.value}>
                    {currency.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button className="swap__arrow-btn" onClick={swapCurrencies}>
            <div className="swap__arrow">⇅</div>
          </button>

          <div className="swap__section">
            <label className="swap__label">Получаете</label>
            <div className="swap__input-group">
              <input
                type="text"
                className="swap__input swap__input--readonly"
                placeholder="0.00"
                value={toAmount}
                readOnly
              />
              <select
                className="swap__select"
                value={toCurrency}
                onChange={(e) => {
                  setToCurrency(e.target.value as 'USD' | 'RUB' | string)
                  setFromAmount('')
                }}
              >
                {availableCurrencies.map((currency) => (
                  <option key={currency.value} value={currency.value}>
                    {currency.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {error && <div className="swap__error">{error}</div>}

        <div className="swap__info">
          <div className="swap__info-item">
            <span className="swap__info-label">Комиссия:</span>
            <span className="swap__info-value">0.1%</span>
          </div>
          <div className="swap__info-item">
            <span className="swap__info-label">Минимум:</span>
            <span className="swap__info-value">
              {wallet.currency === 'RUB' ? '₽1000' : '$10'}
            </span>
          </div>
        </div>

        <Button
          fullWidth
          size="large"
          onClick={handleSwap}
          disabled={!fromAmount || parseFloat(fromAmount) <= 0 || fromCurrency === toCurrency}
        >
          Обменять
        </Button>

        <TransactionsList limit={3} />
      </div>
    </div>
  )
}
