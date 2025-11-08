import React from 'react'

const items = [
{ href: '#hero', label: 'Home' },
{ href: '#about', label: 'About' },
{ href: '#education', label: 'Education' },
{ href: '#research', label: 'Research' },
{ href: '#publications', label: 'Publications' },
{ href: '#skills', label: 'Skills' },
{ href: '#leadership', label: 'Leadership' },
{ href: '#contact', label: 'Contact' }
]

export default function Navbar() {
return (
<header className="fixed inset-x-0 top-0 z-50 backdrop-blur bg-white/70 border-b">
<nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
<a href="#hero" className="font-semibold text-slate-900">JK • Portfolio</a>
<ul className="hidden md:flex items-center gap-5 text-sm text-slate-700">
{items.map(i => (
<li key={i.href}>
<a href={i.href} className="hover:text-purple-700 transition-colors">{i.label}</a>
</li>
))}
</ul>
</nav>
</header>
)
}