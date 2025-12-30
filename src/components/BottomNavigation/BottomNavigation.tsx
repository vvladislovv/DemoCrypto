import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  WalletIcon,
  StatisticsIcon,
  HistoryIcon,
  ProfileIcon,
} from '@/components/Icons/Icons'
import './BottomNavigation.css'

const navItems = [
  { path: '/', Icon: WalletIcon, label: 'Кошелек' },
  { path: '/trading', Icon: StatisticsIcon, label: 'Торговля' },
  { path: '/transactions', Icon: HistoryIcon, label: 'История' },
  { path: '/profile', Icon: ProfileIcon, label: 'Профиль' },
]

export const BottomNavigation = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [isVisible, setIsVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollContainer = document.querySelector('.layout__content')
      if (!scrollContainer) return
      
      const currentScrollY = scrollContainer.scrollTop
      
      // Показываем навигацию при прокрутке вверх или в начале страницы
      if (currentScrollY < lastScrollY.current || currentScrollY < 50) {
        setIsVisible(true)
      } 
      // Скрываем при прокрутке вниз
      else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false)
      }
      
      lastScrollY.current = currentScrollY
    }

    const scrollContainer = document.querySelector('.layout__content')
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true })
      return () => scrollContainer.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <nav className={`bottom-nav ${!isVisible ? 'bottom-nav--hidden' : ''}`}>
      {navItems.map((item) => {
        const isActive = location.pathname === item.path
        const IconComponent = item.Icon
        return (
          <button
            key={item.path}
            className={`bottom-nav__item ${isActive ? 'bottom-nav__item--active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <IconComponent className="bottom-nav__icon" size={24} />
            <span className="bottom-nav__label">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

