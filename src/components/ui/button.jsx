import React from 'react'

export function Button({ className = '', variant = 'solid', ...props }) {
const base = 'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2'
const variants = {
solid: 'bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-400',
outline: 'border-2 border-slate-900 text-slate-900 hover:bg-slate-50 focus:ring-slate-400',
ghost: 'text-slate-700 hover:bg-slate-100 focus:ring-slate-300'
}
return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}
export default Button