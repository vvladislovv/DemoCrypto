import { useState, useCallback } from 'react'
import { useWalletStore } from '@/store/walletStore'
import { Header } from '@/components/Header/Header'
import { Card } from '@/components/Card/Card'
import { Button } from '@/components/Button/Button'
import { TransactionsList } from '@/components/TransactionsList/TransactionsList'
import { formatCurrency, formatAddress } from '@/utils/format'
import './Profile.css'

export const Profile = () => {
  const { wallet, profile, transactions, balanceHidden, updateProfile, updateWallet } = useWalletStore()
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(profile.name)
  const [editUsername, setEditUsername] = useState(profile.username || '')
  const [editEmail, setEditEmail] = useState(profile.email || '')
  const [editPhone, setEditPhone] = useState(profile.phone || '')

  const handleSave = useCallback(() => {
    updateProfile({
      name: editName.trim() || 'Пользователь',
      username: editUsername.trim() || undefined,
      email: editEmail.trim() || undefined,
      phone: editPhone.trim() || undefined,
    })
    setIsEditing(false)
  }, [editName, editUsername, editEmail, editPhone, updateProfile])

  const handleCancel = useCallback(() => {
    setEditName(profile.name)
    setEditUsername(profile.username || '')
    setEditEmail(profile.email || '')
    setEditPhone(profile.phone || '')
    setIsEditing(false)
  }, [profile])

  const stats = [
    {
      label: 'Всего транзакций',
      value: transactions.length.toString(),
      icon: '📊',
    },
    {
      label: 'Баланс',
      value: balanceHidden ? '••••••' : formatCurrency(wallet.balance, wallet.currency),
      icon: '💰',
    },
    {
      label: 'Адрес',
      value: formatAddress(wallet.address),
      icon: '🔑',
    },
  ]

  return (
    <div className="profile">
      <Header title="Профиль" />
      
      <div className="profile__content">
        <Card className="profile__header">
          <div className="profile__avatar">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          {!isEditing ? (
            <>
              <div className="profile__name">{profile.name}</div>
              {profile.username && (
                <div className="profile__username">{profile.username}</div>
              )}
              <button
                className="profile__edit-btn"
                onClick={() => setIsEditing(true)}
              >
                ✏️ Редактировать
              </button>
            </>
          ) : (
            <div className="profile__edit-form">
              <div className="profile__edit-field">
                <label className="profile__edit-label">Имя</label>
                <input
                  type="text"
                  className="profile__edit-input"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Введите имя"
                />
              </div>
              <div className="profile__edit-field">
                <label className="profile__edit-label">Username</label>
                <input
                  type="text"
                  className="profile__edit-input"
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  placeholder="@username"
                />
              </div>
              <div className="profile__edit-field">
                <label className="profile__edit-label">Email</label>
                <input
                  type="email"
                  className="profile__edit-input"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  placeholder="email@example.com"
                />
              </div>
              <div className="profile__edit-field">
                <label className="profile__edit-label">Телефон</label>
                <input
                  type="tel"
                  className="profile__edit-input"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="+7 (999) 123-45-67"
                />
              </div>
              <div className="profile__edit-actions">
                <Button
                  variant="outline"
                  onClick={handleCancel}
                >
                  Отмена
                </Button>
                <Button
                  onClick={handleSave}
                >
                  Сохранить
                </Button>
              </div>
            </div>
          )}
        </Card>

        <div className="profile__stats">
          {stats.map((stat) => (
            <Card key={stat.label} className="profile__stat-card">
              <div className="profile__stat-icon">{stat.icon}</div>
              <div className="profile__stat-content">
                <div className="profile__stat-label">{stat.label}</div>
                <div className="profile__stat-value">{stat.value}</div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="profile__wallet-info">
          <div className="profile__wallet-title">Информация о кошельке</div>
          <div className="profile__wallet-details">
            <div className="profile__wallet-row">
              <span className="profile__wallet-label">Адрес:</span>
              <span className="profile__wallet-value">{wallet.address}</span>
            </div>
            <div className="profile__wallet-row">
              <span className="profile__wallet-label">Валюта:</span>
              <select
                className="profile__wallet-currency-select"
                value={wallet.currency}
                onChange={(e) => {
                  updateWallet({ currency: e.target.value as 'USD' | 'RUB' })
                }}
              >
                <option value="USD">USD</option>
                <option value="RUB">RUB</option>
              </select>
            </div>
          </div>
        </Card>

        <TransactionsList limit={5} />
      </div>
    </div>
  )
}

