// Генерация фейковых данных для графиков
export const generateChartData = (days: number = 30, basePrice: number = 100) => {
  const data = []
  const now = Date.now()
  const dayMs = 24 * 60 * 60 * 1000

  for (let i = days; i >= 0; i--) {
    const date = new Date(now - i * dayMs)
    // Генерируем реалистичные колебания цены
    const variation = (Math.random() - 0.5) * 0.1 // ±5%
    const price = basePrice * (1 + variation)
    
    data.push({
      date: date.getTime(),
      price: Math.max(price, basePrice * 0.5), // Минимум 50% от базовой цены
      volume: Math.random() * 1000000,
    })
  }

  return data
}

export const getCryptoChartData = (symbol: string, days: number = 30) => {
  const basePrices: Record<string, number> = {
    BTC: 43000,
    ETH: 2600,
    SOL: 125,
    USDT: 1,
    BNB: 300,
    MATIC: 0.8,
    AVAX: 30,
    DOGE: 0.08,
    XRP: 0.6,
    ADA: 0.5,
    DOT: 7,
    LINK: 15,
  }

  const basePrice = basePrices[symbol] || 100
  return generateChartData(days, basePrice)
}


