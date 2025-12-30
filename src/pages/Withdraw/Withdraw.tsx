import { useState, useEffect } from 'react'
import { useWalletStore } from '@/store/walletStore'
import { Header } from '@/components/Header/Header'
import { Card } from '@/components/Card/Card'
import { Button } from '@/components/Button/Button'
import { TransactionsList } from '@/components/TransactionsList/TransactionsList'
import { formatCurrency } from '@/utils/format'
import { validateAddress, validateAmount } from '@/utils/validation'
import { CRYPTO_CURRENCIES } from '@/utils/constants'
import './Withdraw.css'

type CryptoId = typeof CRYPTO_CURRENCIES[number]['id']

export const Withdraw = () => {
  const { wallet, cryptoAssets, withdraw, balanceHidden } = useWalletStore()
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoId>(CRYPTO_CURRENCIES[0].id)
  const [selectedNetwork, setSelectedNetwork] = useState<string>('')
  const [amount, setAmount] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')

  const crypto = CRYPTO_CURRENCIES.find(c => c.id === selectedCrypto)
  const networks = crypto?.networks || []
  const currentNetwork = networks.find(n => n.id === selectedNetwork) || networks[0]
  const asset = cryptoAssets.find(a => a.id === selectedCrypto)

  // Инициализация сети при выборе криптовалюты
  useEffect(() => {
    if (networks.length > 0 && !selectedNetwork && networks[0]) {
      setSelectedNetwork(networks[0].id)
    }
  }, [selectedCrypto, networks, selectedNetwork])

  const handleWithdraw = () => {
    setError('')
    
    // Валидация адреса
    if (!address.trim()) {
      setError('Введите адрес получателя')
      return
    }

    const addressError = validateAddress(address.trim(), currentNetwork?.name)
    if (addressError) {
      setError(addressError)
      return
    }
    
    if (!currentNetwork) {
      setError('Выберите сеть')
      return
    }
    
    if (!crypto) {
      setError('Выберите криптовалюту')
      return
    }

    if (!asset) {
      setError('Криптовалюта не найдена')
      return
    }
    
    // Валидация суммы
    const amountError = validateAmount(
      amount,
      currentNetwork.minAmount,
      undefined,
      asset.amount
    )
    
    if (amountError) {
      setError(amountError)
      return
    }

    const numAmount = parseFloat(amount)

    try {
      withdraw(numAmount, crypto.symbol, currentNetwork.name, address.trim())
      setAmount('')
      setAddress('')
      alert(`Вывод ${numAmount} ${crypto.symbol} выполнен успешно!`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка вывода средств')
    }
  }

  return (
    <div className="withdraw">
      <Header title="Вывести" showBack />
      
      <div className="withdraw__content">
        <Card className="withdraw__info-card">
          <div className="withdraw__info-label">Доступно</div>
          <div className="withdraw__info-amount">
            {balanceHidden ? '••••••' : (asset ? `${asset.amount.toFixed(6)} ${asset.symbol}` : '0.00')}
          </div>
          <div className="withdraw__info-value">
            {balanceHidden ? '••••••' : (asset ? formatCurrency(asset.value, wallet.currency) : formatCurrency(0, wallet.currency))}
          </div>
        </Card>

        <Card className="withdraw__select-card">
          <label className="withdraw__label">Выберите криптовалюту</label>
          <div className="withdraw__crypto-list">
            {CRYPTO_CURRENCIES.map((cryptoItem) => {
              const itemAsset = cryptoAssets.find(a => a.id === cryptoItem.id)
              const hasBalance = itemAsset && itemAsset.amount > 0
              
              return (
                <button
                  key={cryptoItem.id}
                  className={`withdraw__crypto-btn ${selectedCrypto === cryptoItem.id ? 'withdraw__crypto-btn--active' : ''} ${!hasBalance ? 'withdraw__crypto-btn--disabled' : ''}`}
                  onClick={() => {
                    if (hasBalance) {
                      setSelectedCrypto(cryptoItem.id as CryptoId)
                      setSelectedNetwork(cryptoItem.networks?.[0]?.id || '')
                    }
                  }}
                  disabled={!hasBalance}
                >
                  <div className="withdraw__crypto-icon">{cryptoItem.icon}</div>
                  <div className="withdraw__crypto-info">
                    <div className="withdraw__crypto-symbol">{cryptoItem.symbol}</div>
                    <div className="withdraw__crypto-name">{cryptoItem.name}</div>
                    {itemAsset && (
                      <div className="withdraw__crypto-balance">
                        {balanceHidden ? '••••••' : `${itemAsset.amount.toFixed(4)} ${itemAsset.symbol}`}
                      </div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </Card>

        {networks.length > 0 && (
          <Card className="withdraw__select-card">
            <label className="withdraw__label">Выберите сеть</label>
            <div className="withdraw__network-list">
              {networks.map((network) => (
                <button
                  key={network.id}
                  className={`withdraw__network-btn ${selectedNetwork === network.id ? 'withdraw__network-btn--active' : ''}`}
                  onClick={() => setSelectedNetwork(network.id)}
                >
                  <div className="withdraw__network-info">
                    <div className="withdraw__network-name">{network.name}</div>
                    <div className="withdraw__network-fee">
                      Комиссия: ~{network.fee} {network.symbol}
                    </div>
                    {network.minAmount && (
                      <div className="withdraw__network-min">
                        Мин: {network.minAmount} {crypto?.symbol}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </Card>
        )}

        <div className="withdraw__form">
          <div className="withdraw__field">
            <label className="withdraw__label">Адрес получателя</label>
            <input
              type="text"
              className="withdraw__input"
              placeholder="Введите адрес кошелька"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value)
                setError('')
              }}
            />
          </div>

          <div className="withdraw__field">
            <label className="withdraw__label">Сумма</label>
            <div className="withdraw__input-wrapper">
              <input
                type="number"
                className="withdraw__input"
                placeholder="0.00"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  setError('')
                }}
                step="0.00000001"
              />
              <span className="withdraw__currency">{crypto?.symbol}</span>
            </div>
            {asset && (
              <div className="withdraw__balance-info">
                Доступно: {balanceHidden ? '••••••' : `${asset.amount.toFixed(6)} ${asset.symbol}`}
              </div>
            )}
            {currentNetwork && (
              <div className="withdraw__fee-info">
                Комиссия сети: ~{currentNetwork.fee} {currentNetwork.symbol}
              </div>
            )}
          </div>

          {error && <div className="withdraw__error">{error}</div>}
        </div>

        <Button
          fullWidth
          size="large"
          onClick={handleWithdraw}
          disabled={!amount || !address || parseFloat(amount) <= 0}
        >
          Вывести
        </Button>

        <TransactionsList limit={3} />
      </div>
    </div>
  )
}
