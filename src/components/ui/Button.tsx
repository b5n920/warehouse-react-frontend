import type { ButtonHTMLAttributes } from 'react'

export default function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      style={{
        padding: '0.5rem 0.9rem',
        border: '1px solid #cbd5e1',
        borderRadius: '8px',
        backgroundColor: '#0f172a',
        color: '#fff',
        cursor: 'pointer',
      }}
    />
  )
}
