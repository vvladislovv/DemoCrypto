import { ReactNode, CSSProperties } from 'react'
import './Card.css'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  style?: CSSProperties
}

export const Card = ({ children, className = '', onClick, style }: CardProps) => {
  return (
    <div className={`card ${className}`} onClick={onClick} style={style}>
      {children}
    </div>
  )
}


