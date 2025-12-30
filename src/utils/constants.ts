export const DEFAULT_WALLET_ADDRESS = '0X078E...95654'

export const CRYPTO_CURRENCIES = [
  { 
    id: 'btc', 
    symbol: 'BTC', 
    name: 'Bitcoin', 
    icon: '₿',
    address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    networks: [
      { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh', fee: 0.00001, minAmount: 0.0001 }
    ]
  },
  { 
    id: 'eth', 
    symbol: 'ETH', 
    name: 'Ethereum', 
    icon: 'Ξ',
    address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4',
    networks: [
      { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.001, minAmount: 0.01 },
      { id: 'bsc', name: 'BNB Smart Chain', symbol: 'BSC', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.0005, minAmount: 0.005 },
      { id: 'polygon', name: 'Polygon', symbol: 'MATIC', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.001, minAmount: 0.01 },
      { id: 'arbitrum', name: 'Arbitrum One', symbol: 'ETH', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.0003, minAmount: 0.005 },
      { id: 'optimism', name: 'Optimism', symbol: 'ETH', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.0003, minAmount: 0.005 }
    ]
  },
  { 
    id: 'usdt', 
    symbol: 'USDT', 
    name: 'Tether', 
    icon: '₮',
    address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4',
    networks: [
      { id: 'ethereum', name: 'Ethereum (ERC20)', symbol: 'USDT', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 10, minAmount: 50 },
      { id: 'bsc', name: 'BNB Smart Chain (BEP20)', symbol: 'USDT', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 1, minAmount: 10 },
      { id: 'tron', name: 'TRON (TRC20)', symbol: 'USDT', address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t', fee: 0, minAmount: 10 },
      { id: 'polygon', name: 'Polygon (ERC20)', symbol: 'USDT', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.5, minAmount: 5 },
      { id: 'arbitrum', name: 'Arbitrum One (ERC20)', symbol: 'USDT', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.3, minAmount: 5 },
      { id: 'optimism', name: 'Optimism (ERC20)', symbol: 'USDT', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.3, minAmount: 5 },
      { id: 'avalanche', name: 'Avalanche C-Chain', symbol: 'USDT', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.5, minAmount: 5 },
      { id: 'fantom', name: 'Fantom', symbol: 'USDT', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.1, minAmount: 5 }
    ]
  },
  { 
    id: 'sol', 
    symbol: 'SOL', 
    name: 'Solana', 
    icon: '◎',
    address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    networks: [
      { id: 'solana', name: 'Solana', symbol: 'SOL', address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU', fee: 0.00025, minAmount: 0.01 }
    ]
  },
  { 
    id: 'bnb', 
    symbol: 'BNB', 
    name: 'BNB', 
    icon: '🔶',
    address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4',
    networks: [
      { id: 'bsc', name: 'BNB Smart Chain', symbol: 'BNB', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.0005, minAmount: 0.01 }
    ]
  },
  { 
    id: 'matic', 
    symbol: 'MATIC', 
    name: 'Polygon', 
    icon: '💜',
    address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4',
    networks: [
      { id: 'polygon', name: 'Polygon', symbol: 'MATIC', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.001, minAmount: 0.01 }
    ]
  },
  { 
    id: 'avax', 
    symbol: 'AVAX', 
    name: 'Avalanche', 
    icon: '🔺',
    address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4',
    networks: [
      { id: 'avalanche', name: 'Avalanche C-Chain', symbol: 'AVAX', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.001, minAmount: 0.01 }
    ]
  },
  { 
    id: 'doge', 
    symbol: 'DOGE', 
    name: 'Dogecoin', 
    icon: '🐕',
    address: 'D7Y55LdR8X7M2Hi3j8zzyK8mW7N5FG2kqP',
    networks: [
      { id: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE', address: 'D7Y55LdR8X7M2Hi3j8zzyK8mW7N5FG2kqP', fee: 1, minAmount: 10 }
    ]
  },
  { 
    id: 'xrp', 
    symbol: 'XRP', 
    name: 'Ripple', 
    icon: '💧',
    address: 'rN7n7otQDd6FczFgLdSqtcsAUdkw6fqRH4',
    networks: [
      { id: 'ripple', name: 'XRP Ledger', symbol: 'XRP', address: 'rN7n7otQDd6FczFgLdSqtcsAUdkw6fqRH4', fee: 0.000012, minAmount: 0.1 }
    ]
  },
  { 
    id: 'ada', 
    symbol: 'ADA', 
    name: 'Cardano', 
    icon: '🔵',
    address: 'addr1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    networks: [
      { id: 'cardano', name: 'Cardano', symbol: 'ADA', address: 'addr1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh', fee: 0.17, minAmount: 1 }
    ]
  },
  { 
    id: 'dot', 
    symbol: 'DOT', 
    name: 'Polkadot', 
    icon: '⚫',
    address: '1FRMM8PEiWXYax7rpS6X4XZX2a8xGwxZqjjWK1PhTKCSjmy',
    networks: [
      { id: 'polkadot', name: 'Polkadot', symbol: 'DOT', address: '1FRMM8PEiWXYax7rpS6X4XZX2a8xGwxZqjjWK1PhTKCSjmy', fee: 0.01, minAmount: 0.1 }
    ]
  },
  { 
    id: 'link', 
    symbol: 'LINK', 
    name: 'Chainlink', 
    icon: '🔗',
    address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4',
    networks: [
      { id: 'ethereum', name: 'Ethereum', symbol: 'LINK', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.1, minAmount: 1 },
      { id: 'bsc', name: 'BNB Smart Chain', symbol: 'LINK', address: '0x742d35Cc6634C0532925a3b844Bc9e2385C5b8E4', fee: 0.05, minAmount: 0.5 }
    ]
  },
] as const

export const TRANSACTION_TYPES = {
  deposit: 'Пополнение',
  withdraw: 'Вывод',
  transfer: 'Перевод',
  receive: 'Получение',
} as const

export const COLORS = {
  primary: '#6B46C1',
  primaryDark: '#553C9A',
  secondary: '#9333EA',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  background: '#1E1B2E',
  surface: '#2A2540',
  text: '#FFFFFF',
  textSecondary: '#A78BFA',
} as const

