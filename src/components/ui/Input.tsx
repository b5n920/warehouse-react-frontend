import type { InputHTMLAttributes } from 'react'

export default function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      style={{
        width: '100%',
        padding: '0.55rem 0.75rem',
        borderRadius: '8px',
        border: '1px solid #cbd5e1',
      }}
    />
  )
}
