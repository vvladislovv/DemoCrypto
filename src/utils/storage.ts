import type { AppState } from '@/types'

const STORAGE_KEY = 'crypto_wallet_state'

export const storageService = {
  save: (state: AppState): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (error) {
      console.error('Ошибка сохранения в localStorage:', error)
    }
  },

  load: (): AppState | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('Ошибка загрузки из localStorage:', error)
      return null
    }
  },

  clear: (): void => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error('Ошибка очистки localStorage:', error)
    }
  },
}


