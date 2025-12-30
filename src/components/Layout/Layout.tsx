import { ReactNode } from 'react'
import { BottomNavigation } from '../BottomNavigation/BottomNavigation'
import './Layout.css'

interface LayoutProps {
  children: ReactNode
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="layout">
      <main className="layout__content">{children}</main>
      <BottomNavigation />
    </div>
  )
}


