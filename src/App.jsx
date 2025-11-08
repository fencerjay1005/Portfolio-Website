import React from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

// Sections
import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Education from '@/sections/Education'
import Research from '@/sections/Research'
import Publications from '@/sections/Publications'
import Skills from '@/sections/Skills'
import Leadership from '@/sections/Leadership'
import Contact from '@/sections/Contact'

export default function App() {
return (
<div className="min-h-screen bg-white text-slate-900">
<Navbar />
<main>
<section id="hero"><Hero /></section>
<section id="about"><About /></section>
<section id="education"><Education /></section>
<section id="research"><Research /></section>
<section id="publications"><Publications /></section>
<section id="skills"><Skills /></section>
<section id="leadership"><Leadership /></section>
<section id="contact"><Contact /></section>
</main>
<Footer />
</div>
)
}