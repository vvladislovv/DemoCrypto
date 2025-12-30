// Фейковые курсы обмена для демонстрации
export const getExchangeRate = (from: string, to: string): number => {
  const usdToRub = 100 // Примерный курс 1 USD = 100 RUB
  
  const rates: Record<string, Record<string, number>> = {
    USD: {
      BTC: 0.000023,
      ETH: 0.00038,
      SOL: 0.008,
      USDT: 1,
      BNB: 0.0033,
      MATIC: 0.8,
      AVAX: 0.005,
      DOGE: 7.5,
      XRP: 1.5,
      ADA: 0.5,
      DOT: 0.14,
      LINK: 0.067,
      RUB: usdToRub,
    },
    RUB: {
      BTC: 0.000023 / usdToRub,
      ETH: 0.00038 / usdToRub,
      SOL: 0.008 / usdToRub,
      USDT: 1 / usdToRub,
      BNB: 0.0033 / usdToRub,
      MATIC: 0.8 / usdToRub,
      AVAX: 0.005 / usdToRub,
      DOGE: 7.5 / usdToRub,
      XRP: 1.5 / usdToRub,
      ADA: 0.5 / usdToRub,
      DOT: 0.14 / usdToRub,
      LINK: 0.067 / usdToRub,
      USD: 1 / usdToRub,
    },
    BTC: {
      USD: 43000,
      ETH: 16.5,
      SOL: 350,
      USDT: 43000,
      BNB: 142,
      MATIC: 34400,
      AVAX: 215,
      DOGE: 322500,
      XRP: 64500,
      ADA: 21500,
      DOT: 6020,
      LINK: 2885,
    },
    ETH: {
      USD: 2600,
      BTC: 0.061,
      SOL: 21,
      USDT: 2600,
      BNB: 8.6,
      MATIC: 2080,
      AVAX: 13,
      DOGE: 19500,
      XRP: 3900,
      ADA: 1300,
      DOT: 364,
      LINK: 175,
    },
    SOL: {
      USD: 125,
      BTC: 0.0029,
      ETH: 0.048,
      USDT: 125,
      BNB: 0.41,
      MATIC: 100,
      AVAX: 0.625,
      DOGE: 937.5,
      XRP: 187.5,
      ADA: 62.5,
      DOT: 17.5,
      LINK: 8.4,
    },
  }

  // Если есть прямой курс
  if (rates[from] && rates[from][to]) {
    return rates[from][to]
  }

  // Если есть обратный курс
  if (rates[to] && rates[to][from]) {
    return 1 / rates[to][from]
  }

  // Через USD как промежуточную валюту
  if (rates.USD && rates.USD[from] && rates.USD[to]) {
    return rates.USD[to] / rates.USD[from]
  }

  // Через RUB как промежуточную валюту
  if (rates.RUB && rates.RUB[from] && rates.RUB[to]) {
    return rates.RUB[to] / rates.RUB[from]
  }

  // Конвертация между USD и RUB
  if (from === 'USD' && to === 'RUB') {
    return usdToRub
  }
  if (from === 'RUB' && to === 'USD') {
    return 1 / usdToRub
  }

  // Дефолтный курс
  return 1
}

export const getBestRate = (from: string, to: string): { rate: number; provider: string } => {
  const rate = getExchangeRate(from, to)
  const providers = ['Binance', 'Coinbase', 'Kraken', 'Uniswap']
  const bestProvider = providers[Math.floor(Math.random() * providers.length)]
  
  return {
    rate,
    provider: bestProvider,
  }
}


