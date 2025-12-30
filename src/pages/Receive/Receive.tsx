import { useWalletStore } from '@/store/walletStore'
import { Header } from '@/components/Header/Header'
import { Card } from '@/components/Card/Card'
import { QRCode } from '@/components/QRCode/QRCode'
import { TransactionsList } from '@/components/TransactionsList/TransactionsList'
import './Receive.css'

export const Receive = () => {
  const { wallet } = useWalletStore()

  const handleCopy = () => {
    navigator.clipboard.writeText(wallet.address)
    alert('Адрес скопирован!')
  }

  return (
    <div className="receive">
      <Header title="Получить" showBack />
      
      <div className="receive__content">
        <Card className="receive__card">
          <div className="receive__title">Ваш адрес кошелька</div>
          <div className="receive__qr-wrapper">
            <QRCode value={wallet.address} size={220} />
          </div>
          <div className="receive__address">{wallet.address}</div>
          <button className="receive__copy-btn" onClick={handleCopy}>
            📋 Копировать адрес
          </button>
        </Card>

        <Card className="receive__info-card">
          <div className="receive__info-title">Как получить средства?</div>
          <div className="receive__info-steps">
            <div className="receive__step">
              <span className="receive__step-number">1</span>
              <span className="receive__step-text">Скопируйте адрес вашего кошелька</span>
            </div>
            <div className="receive__step">
              <span className="receive__step-number">2</span>
              <span className="receive__step-text">Отправьте адрес отправителю</span>
            </div>
            <div className="receive__step">
              <span className="receive__step-number">3</span>
              <span className="receive__step-text">Дождитесь поступления средств</span>
            </div>
          </div>
        </Card>

        <TransactionsList limit={3} />
      </div>
    </div>
  )
}

