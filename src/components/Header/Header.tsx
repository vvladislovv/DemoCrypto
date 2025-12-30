import { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import './Header.css'

interface HeaderProps {
  title: string
  showBack?: boolean
  rightAction?: ReactNode
}

export const Header = ({ title, showBack = false, rightAction }: HeaderProps) => {
  const navigate = useNavigate()

  return (
    <header className="header">
      <div className="header__left">
        {showBack && (
          <button className="header__back" onClick={() => navigate(-1)}>
            ←
          </button>
        )}
      </div>
      <h1 className="header__title">{title}</h1>
      <div className="header__right">{rightAction}</div>
    </header>
  )
}


