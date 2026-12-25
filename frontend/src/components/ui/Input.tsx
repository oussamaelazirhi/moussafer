import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { label?: string }
export default function Input({ label, className = '', ...props }: Props) {
  return <label className="field">{label && <span className="field-label">{label}</span>}<input className={`input ${className}`} {...props} /></label>
}