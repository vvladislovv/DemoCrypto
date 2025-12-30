export interface Wallet {
  id: string
  address: string
  balance: number
  currency: 'USD' | 'RUB'
}

export interface Transaction {
  id: string
  type: 'deposit' | 'withdraw' | 'transfer' | 'receive'
  amount: number
  currency: string
  cryptoCurrency?: string
  network?: string
  from?: string
  to?: string
  description: string
  timestamp: number
  status: 'pending' | 'completed' | 'failed'
}

export interface CryptoAsset {
  id: string
  symbol: string
  name: string
  amount: number
  value: number
  change24h: number
  icon?: string
  address?: string
  networks?: CryptoNetwork[]
}

export interface CryptoNetwork {
  id: string
  name: string
  symbol: string
  address: string
  fee: number
  minAmount: number
}

export interface UserProfile {
  id: string
  name: string
  username?: string
  avatar?: string
  email?: string
  phone?: string
}

export interface AppState {
  wallet: Wallet
  transactions: Transaction[]
  cryptoAssets: CryptoAsset[]
  profile: UserProfile
}

