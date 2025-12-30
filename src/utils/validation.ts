export const validateAddress = (address: string, network?: string): string | null => {
  if (!address || address.trim().length === 0) {
    return 'Адрес не может быть пустым'
  }

  const trimmedAddress = address.trim()

  // Bitcoin address validation
  if (network?.toLowerCase().includes('bitcoin') || network?.toLowerCase().includes('btc')) {
    if (!/^(bc1|[13])[a-zA-HJ-NP-Z0-9]{25,62}$/.test(trimmedAddress)) {
      return 'Неверный формат Bitcoin адреса'
    }
  }

  // Ethereum and EVM-compatible addresses (0x...)
  if (network?.toLowerCase().includes('ethereum') || 
      network?.toLowerCase().includes('bsc') || 
      network?.toLowerCase().includes('polygon') ||
      network?.toLowerCase().includes('arbitrum') ||
      network?.toLowerCase().includes('optimism') ||
      network?.toLowerCase().includes('avalanche') ||
      network?.toLowerCase().includes('fantom')) {
    if (!/^0x[a-fA-F0-9]{40}$/.test(trimmedAddress)) {
      return 'Неверный формат адреса (должен начинаться с 0x и содержать 40 символов)'
    }
  }

  // TRON address validation
  if (network?.toLowerCase().includes('tron') || network?.toLowerCase().includes('trc')) {
    if (!/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(trimmedAddress)) {
      return 'Неверный формат TRON адреса (должен начинаться с T)'
    }
  }

  // Solana address validation
  if (network?.toLowerCase().includes('solana') || network?.toLowerCase().includes('sol')) {
    if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(trimmedAddress)) {
      return 'Неверный формат Solana адреса'
    }
  }

  // Dogecoin address validation
  if (network?.toLowerCase().includes('dogecoin') || network?.toLowerCase().includes('doge')) {
    if (!/^D[5-9A-HJ-NP-U][1-9A-HJ-NP-Za-km-z]{32}$/.test(trimmedAddress)) {
      return 'Неверный формат Dogecoin адреса'
    }
  }

  // XRP address validation
  if (network?.toLowerCase().includes('ripple') || network?.toLowerCase().includes('xrp')) {
    if (!/^r[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(trimmedAddress)) {
      return 'Неверный формат XRP адреса'
    }
  }

  // Cardano address validation
  if (network?.toLowerCase().includes('cardano') || network?.toLowerCase().includes('ada')) {
    if (!/^addr1[a-z0-9]{98}$/.test(trimmedAddress)) {
      return 'Неверный формат Cardano адреса'
    }
  }

  // Generic validation for other addresses
  if (trimmedAddress.length < 10 || trimmedAddress.length > 100) {
    return 'Адрес должен быть от 10 до 100 символов'
  }

  return null
}

export const validateAmount = (
  amount: string | number,
  minAmount?: number,
  maxAmount?: number,
  balance?: number
): string | null => {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount

  if (isNaN(numAmount) || numAmount <= 0) {
    return 'Сумма должна быть больше нуля'
  }

  if (minAmount !== undefined && numAmount < minAmount) {
    return `Минимальная сумма: ${minAmount}`
  }

  if (maxAmount !== undefined && numAmount > maxAmount) {
    return `Максимальная сумма: ${maxAmount}`
  }

  if (balance !== undefined && numAmount > balance) {
    return 'Недостаточно средств'
  }

  return null
}

export const validateEmail = (email: string): string | null => {
  if (!email || email.trim().length === 0) {
    return 'Email не может быть пустым'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.trim())) {
    return 'Неверный формат email'
  }

  return null
}

export const validatePhone = (phone: string): string | null => {
  if (!phone || phone.trim().length === 0) {
    return 'Телефон не может быть пустым'
  }

  const phoneRegex = /^\+?[1-9]\d{1,14}$/
  if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
    return 'Неверный формат телефона'
  }

  return null
}


