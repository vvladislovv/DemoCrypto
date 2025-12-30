import { create } from 'zustand'
import type { Wallet, Transaction, CryptoAsset, UserProfile } from '@/types'
import { storageService } from '@/utils/storage'
import { DEFAULT_WALLET_ADDRESS } from '@/utils/constants'

interface WalletState {
  wallet: Wallet
  transactions: Transaction[]
  cryptoAssets: CryptoAsset[]
  profile: UserProfile
  balanceHidden: boolean
  
  // Actions
  deposit: (amount: number, cryptoCurrency: string, network: string) => void
  withdraw: (amount: number, cryptoCurrency: string, network: string, to: string) => void
  transfer: (amount: number, to: string, description?: string) => void
  addTransaction: (transaction: Transaction) => void
  updateProfile: (profile: Partial<UserProfile>) => void
  updateCryptoAsset: (id: string, asset: Partial<CryptoAsset>) => void
  updateWallet: (updates: Partial<Wallet>) => void
  toggleBalanceHidden: () => void
  initializeWallet: () => void
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

const initialState = {
  wallet: {
    id: '1',
    address: DEFAULT_WALLET_ADDRESS,
    balance: 126490.0,
    currency: 'USD' as const,
  },
  transactions: [],
  cryptoAssets: [
    {
      id: 'btc',
      symbol: 'BTC',
      name: 'Bitcoin',
      amount: 5.56,
      value: 265460.0,
      change24h: -2.6,
    },
    {
      id: 'eth',
      symbol: 'ETH',
      name: 'Ethereum',
      amount: 5.56,
      value: 125000.0,
      change24h: 3.2,
    },
    {
      id: 'usdt',
      symbol: 'USDT',
      name: 'Tether',
      amount: 1000.0,
      value: 1000.0,
      change24h: 0.1,
    },
    {
      id: 'sol',
      symbol: 'SOL',
      name: 'Solana',
      amount: 50.0,
      value: 5000.0,
      change24h: 2.5,
    },
    {
      id: 'bnb',
      symbol: 'BNB',
      name: 'BNB',
      amount: 10.0,
      value: 3000.0,
      change24h: 1.5,
    },
    {
      id: 'matic',
      symbol: 'MATIC',
      name: 'Polygon',
      amount: 500.0,
      value: 400.0,
      change24h: -1.2,
    },
    {
      id: 'avax',
      symbol: 'AVAX',
      name: 'Avalanche',
      amount: 20.0,
      value: 600.0,
      change24h: 2.8,
    },
    {
      id: 'doge',
      symbol: 'DOGE',
      name: 'Dogecoin',
      amount: 1000.0,
      value: 800.0,
      change24h: 0.5,
    },
    {
      id: 'xrp',
      symbol: 'XRP',
      name: 'Ripple',
      amount: 500.0,
      value: 300.0,
      change24h: -0.8,
    },
    {
      id: 'ada',
      symbol: 'ADA',
      name: 'Cardano',
      amount: 200.0,
      value: 100.0,
      change24h: 1.2,
    },
    {
      id: 'dot',
      symbol: 'DOT',
      name: 'Polkadot',
      amount: 50.0,
      value: 350.0,
      change24h: -0.5,
    },
    {
      id: 'link',
      symbol: 'LINK',
      name: 'Chainlink',
      amount: 30.0,
      value: 450.0,
      change24h: 0.3,
    },
  ],
  profile: {
    id: '1',
    name: 'Пользователь',
    username: '@user',
  },
}

export const useWalletStore = create<WalletState>()((set, get) => {
  return {
    ...initialState,
    balanceHidden: false,

    initializeWallet: () => {
      const saved = storageService.load()
      if (saved) {
        set({
          wallet: saved.wallet || initialState.wallet,
          transactions: saved.transactions || initialState.transactions,
          cryptoAssets: saved.cryptoAssets || initialState.cryptoAssets,
          profile: saved.profile || initialState.profile,
          balanceHidden: false,
        })
      }
    },

      deposit: (amount: number, cryptoCurrency: string, network: string) => {
        const { wallet, cryptoAssets, addTransaction } = get()
        const asset = cryptoAssets.find(a => a.symbol === cryptoCurrency)
        
        if (!asset) {
          throw new Error('Криптовалюта не найдена')
        }
        
        // Обновляем баланс криптовалюты
        const updatedAssets = cryptoAssets.map(a =>
          a.symbol === cryptoCurrency
            ? { ...a, amount: a.amount + amount }
            : a
        )
        
        // Обновляем общий баланс в USD (примерный курс)
        const usdValue = amount * (asset.value / asset.amount)
        const newBalance = wallet.balance + usdValue
        
        set({ 
          wallet: { ...wallet, balance: newBalance },
          cryptoAssets: updatedAssets
        })
        
        addTransaction({
          id: generateId(),
          type: 'deposit',
          amount,
          currency: wallet.currency,
          cryptoCurrency,
          network,
          description: `Пополнение ${cryptoCurrency} через ${network}`,
          timestamp: Date.now(),
          status: 'completed',
        })
      },

      withdraw: (amount: number, cryptoCurrency: string, network: string, to: string) => {
        const { wallet, cryptoAssets, addTransaction } = get()
        const asset = cryptoAssets.find(a => a.symbol === cryptoCurrency)
        
        if (!asset) {
          throw new Error('Криптовалюта не найдена')
        }
        
        if (asset.amount < amount) {
          throw new Error('Недостаточно средств')
        }
        
        // Обновляем баланс криптовалюты
        const updatedAssets = cryptoAssets.map(a =>
          a.symbol === cryptoCurrency
            ? { ...a, amount: a.amount - amount }
            : a
        )
        
        // Обновляем общий баланс в USD
        const usdValue = amount * (asset.value / asset.amount)
        const newBalance = wallet.balance - usdValue
        
        set({ 
          wallet: { ...wallet, balance: newBalance },
          cryptoAssets: updatedAssets
        })
        
        addTransaction({
          id: generateId(),
          type: 'withdraw',
          amount,
          currency: wallet.currency,
          cryptoCurrency,
          network,
          to,
          description: `Вывод ${cryptoCurrency} через ${network}`,
          timestamp: Date.now(),
          status: 'completed',
        })
      },

      transfer: (amount: number, to: string, description?: string) => {
        const { wallet, addTransaction } = get()
        if (wallet.balance < amount) {
          throw new Error('Недостаточно средств')
        }
        
        const newBalance = wallet.balance - amount
        set({ wallet: { ...wallet, balance: newBalance } })
        
        addTransaction({
          id: generateId(),
          type: 'transfer',
          amount,
          currency: wallet.currency,
          to,
          from: wallet.address,
          description: description || 'Перевод средств',
          timestamp: Date.now(),
          status: 'completed',
        })
      },

      addTransaction: (transaction: Transaction) => {
        const { transactions } = get()
        const updated = [transaction, ...transactions]
        set({ transactions: updated })
        
        // Сохраняем в localStorage
        const state = get()
        storageService.save({
          wallet: state.wallet,
          transactions: state.transactions,
          cryptoAssets: state.cryptoAssets,
          profile: state.profile,
        })
      },

      updateProfile: (updates: Partial<UserProfile>) => {
        const { profile } = get()
        set({ profile: { ...profile, ...updates } })
        
        const state = get()
        storageService.save({
          wallet: state.wallet,
          transactions: state.transactions,
          cryptoAssets: state.cryptoAssets,
          profile: state.profile,
        })
      },

      updateCryptoAsset: (id: string, updates: Partial<CryptoAsset>) => {
        const { cryptoAssets } = get()
        const updated = cryptoAssets.map(asset =>
          asset.id === id ? { ...asset, ...updates } : asset
        )
        set({ cryptoAssets: updated })
        
        const state = get()
        storageService.save({
          wallet: state.wallet,
          transactions: state.transactions,
          cryptoAssets: state.cryptoAssets,
          profile: state.profile,
        })
      },

      updateWallet: (updates: Partial<Wallet>) => {
        const { wallet } = get()
        set({ wallet: { ...wallet, ...updates } })
        
        const state = get()
        storageService.save({
          wallet: state.wallet,
          transactions: state.transactions,
          cryptoAssets: state.cryptoAssets,
          profile: state.profile,
        })
      },

      toggleBalanceHidden: () => {
        const { balanceHidden } = get()
        set({ balanceHidden: !balanceHidden })
        
        const state = get()
        storageService.save({
          wallet: state.wallet,
          transactions: state.transactions,
          cryptoAssets: state.cryptoAssets,
          profile: state.profile,
        })
      },
  }
})

