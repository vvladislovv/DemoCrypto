import { useState, useEffect } from 'react'
import { useWalletStore } from '@/store/walletStore'
import { Header } from '@/components/Header/Header'
import { Card } from '@/components/Card/Card'
import { Button } from '@/components/Button/Button'
import { QRCode } from '@/components/QRCode/QRCode'
import { TransactionsList } from '@/components/TransactionsList/TransactionsList'
import { formatCurrency, formatAddress } from '@/utils/format'
import { validateAddress } from '@/utils/validation'
import { CRYPTO_CURRENCIES } from '@/utils/constants'
import './Deposit.css'

type CryptoId = typeof CRYPTO_CURRENCIES[number]['id']

export const Deposit = () => {
  const { wallet, cryptoAssets, deposit, balanceHidden } = useWalletStore()
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoId>(CRYPTO_CURRENCIES[0].id)
  const [selectedNetwork, setSelectedNetwork] = useState<string>('')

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

  const handleDeposit = () => {
    if (!currentNetwork) {
      alert('Выберите сеть')
      return
    }
    
    if (!crypto) {
      alert('Выберите криптовалюту')
      return
    }

    // Валидация адреса
    const addressError = validateAddress(currentNetwork.address, currentNetwork.name)
    if (addressError) {
      alert(addressError)
      return
    }
    
    const amount = 0.1 // Тестовое пополнение
    try {
      deposit(amount, crypto.symbol, currentNetwork.name)
      alert(`Пополнение ${crypto.symbol} на сумму ${amount} ${crypto.symbol} успешно!`)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Ошибка пополнения')
    }
  }

  const handleCopyAddress = () => {
    if (currentNetwork?.address) {
      navigator.clipboard.writeText(currentNetwork.address)
      alert('Адрес скопирован!')
    }
  }

  return (
    <div className="deposit">
      <Header title="Пополнить" showBack />
      
      <div className="deposit__content">
        <Card className="deposit__info-card">
          <div className="deposit__info-label">Доступно</div>
          <div className="deposit__info-amount">
            {balanceHidden ? '••••••' : (asset ? `${asset.amount.toFixed(6)} ${asset.symbol}` : '0.00')}
          </div>
          <div className="deposit__info-value">
            {balanceHidden ? '••••••' : (asset ? formatCurrency(asset.value, wallet.currency) : formatCurrency(0, wallet.currency))}
          </div>
        </Card>

        <Card className="deposit__select-card">
          <label className="deposit__label">Выберите криптовалюту</label>
          <div className="deposit__crypto-list">
            {CRYPTO_CURRENCIES.map((cryptoItem) => (
              <button
                key={cryptoItem.id}
                className={`deposit__crypto-btn ${selectedCrypto === cryptoItem.id ? 'deposit__crypto-btn--active' : ''}`}
                onClick={() => {
                  setSelectedCrypto(cryptoItem.id as CryptoId)
                  setSelectedNetwork(cryptoItem.networks?.[0]?.id || '')
                }}
              >
                <div className="deposit__crypto-icon">{cryptoItem.icon}</div>
                <div className="deposit__crypto-info">
                  <div className="deposit__crypto-symbol">{cryptoItem.symbol}</div>
                  <div className="deposit__crypto-name">{cryptoItem.name}</div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {networks.length > 0 && (
          <Card className="deposit__select-card">
            <label className="deposit__label">Выберите сеть</label>
            <div className="deposit__network-list">
              {networks.map((network) => (
                <button
                  key={network.id}
                  className={`deposit__network-btn ${selectedNetwork === network.id ? 'deposit__network-btn--active' : ''}`}
                  onClick={() => setSelectedNetwork(network.id)}
                >
                  <div className="deposit__network-info">
                    <div className="deposit__network-name">{network.name}</div>
                    <div className="deposit__network-fee">
                      Комиссия: ~{network.fee} {network.symbol}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        )}

        {currentNetwork && (
          <Card className="deposit__address-card">
            <div className="deposit__address-label">Адрес для пополнения</div>
            <div className="deposit__qr-wrapper">
              <QRCode value={currentNetwork.address} size={220} />
            </div>
            <div className="deposit__address-value" onClick={handleCopyAddress}>
              {formatAddress(currentNetwork.address, 8, 8)}
            </div>
            <div className="deposit__address-full">
              {currentNetwork.address}
            </div>
            <Button
              variant="outline"
              fullWidth
              onClick={handleCopyAddress}
            >
              📋 Копировать адрес
            </Button>
            <div className="deposit__warning">
              ⚠️ Отправляйте только {crypto?.symbol} через сеть {currentNetwork.name}. 
              Отправка других монет приведет к потере средств.
            </div>
          </Card>
        )}

        <Button
          fullWidth
          size="large"
          onClick={handleDeposit}
        >
          Симулировать пополнение
        </Button>

        <TransactionsList limit={3} />
      </div>
    </div>
  )
}
