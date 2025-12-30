import { useEffect } from 'react'

export const useTelegram = () => {
  useEffect(() => {
    // Инициализация Telegram WebApp SDK
    const script = document.createElement('script')
    script.src = 'https://telegram.org/js/telegram-web-app.js'
    script.async = true
    document.head.appendChild(script)

    script.onload = () => {
      if (window.Telegram?.WebApp) {
        const tg = window.Telegram.WebApp
        tg.ready()
        tg.expand()
        
        // Настройка темы
        tg.setHeaderColor('#2A2540')
        tg.setBackgroundColor('#1E1B2E')
      }
    }

    return () => {
      document.head.removeChild(script)
    }
  }, [])
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        ready: () => void
        expand: () => void
        setHeaderColor: (color: string) => void
        setBackgroundColor: (color: string) => void
        initData?: string
        initDataUnsafe?: {
          user?: {
            id: number
            first_name: string
            last_name?: string
            username?: string
          }
        }
      }
    }
  }
}


