import { useState } from 'react'
import { useWalletStore } from '@/store/walletStore'
import { Header } from '@/components/Header/Header'
import { Card } from '@/components/Card/Card'
import { Button } from '@/components/Button/Button'
import { TransactionsList } from '@/components/TransactionsList/TransactionsList'
import { formatCurrency } from '@/utils/format'
import { validateAddress, validateAmount } from '@/utils/validation'
import './Send.css'

export const Send = () => {
  const { wallet, transfer } = useWalletStore()
  const [amount, setAmount] = useState('')
  const [address, setAddress] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  const handleSend = () => {
    setError('')
    
    // Валидация адреса
    if (!address.trim()) {
      setError('Введите адрес получателя')
      return
    }

    const addressError = validateAddress(address.trim())
    if (addressError) {
      setError(addressError)
      return
    }
    
    // Валидация суммы
    if (!amount || amount.trim().length === 0) {
      setError('Введите сумму')
      return
    }

    const amountError = validateAmount(amount, 0.0001, undefined, wallet.balance)
    if (amountError) {
      setError(amountError)
      return
    }
    
    const numAmount = parseFloat(amount)

    try {
      transfer(numAmount, address.trim(), description || undefined)
      setAmount('')
      setAddress('')
      setDescription('')
      alert('Перевод выполнен успешно!')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка перевода')
    }
  }

  return (
    <div className="send">
      <Header title="Отправить" showBack />
      
      <div className="send__content">
        <Card className="send__balance-card">
          <div className="send__balance-label">Доступно</div>
          <div className="send__balance-amount">
            {formatCurrency(wallet.balance, wallet.currency)}
          </div>
        </Card>

        <div className="send__form">
          <div className="send__field">
            <label className="send__label">Адрес получателя</label>
            <input
              type="text"
              className="send__input"
              placeholder="0x..."
              value={address}
              onChange={(e) => {
                setAddress(e.target.value)
                setError('')
              }}
              required
            />
          </div>

          <div className="send__field">
            <label className="send__label">Сумма</label>
            <div className="send__input-wrapper">
              <input
                type="number"
                className="send__input"
                placeholder="0.00"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  setError('')
                }}
              />
              <span className="send__currency">{wallet.currency}</span>
            </div>
          </div>

          <div className="send__field">
            <label className="send__label">Описание (необязательно)</label>
            <input
              type="text"
              className="send__input"
              placeholder="Комментарий к переводу"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {error && <div className="send__error">{error}</div>}
        </div>

        <Button
          fullWidth
          size="large"
          onClick={handleSend}
          disabled={!amount || !address || parseFloat(amount) <= 0}
        >
          Отправить
        </Button>

        <TransactionsList limit={3} />
      </div>
    </div>
  )
}

