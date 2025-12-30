import { useMemo } from 'react'
import './QRCode.css'

interface QRCodeProps {
  value: string
  size?: number
  className?: string
}

// Простая реализация QR-кода через Canvas API
export const QRCode = ({ value, size = 200, className = '' }: QRCodeProps) => {
  // Используем простой текстовый QR-код через API или просто показываем адрес
  // Для реального QR-кода нужна библиотека, но можно использовать внешний сервис
  const qrUrl = useMemo(
    () => `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(value)}`,
    [value, size]
  )

  return (
    <div className={`qr-code ${className}`}>
      <img
        src={qrUrl}
        alt="QR Code"
        width={size}
        height={size}
        style={{
          borderRadius: '12px',
          background: '#FFFFFF',
          padding: '10px',
        }}
        onError={(e) => {
          // Если не удалось загрузить, показываем адрес
          const target = e.target as HTMLImageElement
          target.style.display = 'none'
          const parent = target.parentElement
          if (parent) {
            parent.innerHTML = `<div style="padding: 20px; word-break: break-all; font-size: 12px; color: white;">${value}</div>`
          }
        }}
      />
    </div>
  )
}
