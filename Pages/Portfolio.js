import React from "react";
import Hero from "../src/sections/Hero.jsx";
import About from "../src/sections/About.jsx";
import Education from "../src/sections/Education.jsx";
import Research from "../src/sections/Research.jsx";
import Publications from "../src/sections/Publications.jsx";
import Skills from "../src/sections/Skills/index.js";
import Leadership from "../src/sections/Leadership/index.js";
import Contact from "../src/sections/Contact.jsx";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <Hero />
      <About />
      <Education />
      <Research />
      <Publications />
      <Skills />
      <Leadership />
      <Contact />
    </div>
  );
}