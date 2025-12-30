import { useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useWalletStore } from '@/store/walletStore'
import { useTelegram } from '@/hooks/useTelegram'
import { Layout } from '@/components/Layout/Layout'
import { ErrorBoundary } from '@/components/ErrorBoundary/ErrorBoundary'
import { Home } from '@/pages/Home/Home'
import './styles/global.css'
import './styles/mobile.css'

// Lazy load pages for better performance
const Deposit = lazy(() => import('@/pages/Deposit/Deposit').then(m => ({ default: m.Deposit })))
const Withdraw = lazy(() => import('@/pages/Withdraw/Withdraw').then(m => ({ default: m.Withdraw })))
const Send = lazy(() => import('@/pages/Send/Send').then(m => ({ default: m.Send })))
const Receive = lazy(() => import('@/pages/Receive/Receive').then(m => ({ default: m.Receive })))
const Swap = lazy(() => import('@/pages/Swap/Swap').then(m => ({ default: m.Swap })))
const Transactions = lazy(() => import('@/pages/Transactions/Transactions').then(m => ({ default: m.Transactions })))
const Profile = lazy(() => import('@/pages/Profile/Profile').then(m => ({ default: m.Profile })))
const Statistics = lazy(() => import('@/pages/Statistics/Statistics').then(m => ({ default: m.Statistics })))
const Trading = lazy(() => import('@/pages/Trading/Trading').then(m => ({ default: m.Trading })))

const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh',
    color: 'var(--color-text)'
  }}>
    Загрузка...
  </div>
)

function App() {
  const initializeWallet = useWalletStore((state) => state.initializeWallet)
  useTelegram()

  useEffect(() => {
    initializeWallet()
    
    // Обновляем профиль из Telegram, если доступен
    if (window.Telegram?.WebApp?.initDataUnsafe?.user) {
      const user = window.Telegram.WebApp.initDataUnsafe.user
      useWalletStore.getState().updateProfile({
        name: `${user.first_name} ${user.last_name || ''}`.trim(),
        username: user.username ? `@${user.username}` : undefined,
      })
    }
  }, [initializeWallet])

  return (
    <ErrorBoundary>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Layout>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/deposit" element={<Deposit />} />
              <Route path="/withdraw" element={<Withdraw />} />
              <Route path="/send" element={<Send />} />
              <Route path="/receive" element={<Receive />} />
              <Route path="/swap" element={<Swap />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/trading/:cryptoId?" element={<Trading />} />
              <Route path="/asset/:cryptoId?" element={<Trading />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App

