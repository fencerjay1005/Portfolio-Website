import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Profile Image Placeholder */}
          <div className="w-40 h-40 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-700 flex items-center justify-center text-white text-6xl font-light shadow-2xl">
            JK
          </div>

          <h1 className="text-6xl md:text-7xl font-light text-slate-900 mb-4 tracking-tight">
            Jay Khandelwal
          </h1>
          
          <p className="text-2xl md:text-3xl text-purple-700 font-light mb-6">
            Molecular Microbiologist & Immunology Researcher
          </p>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Master's Candidate at Johns Hopkins Bloomberg School of Public Health
            <br />
            <span className="text-slate-500">Specializing in Infectious Diseases & Antibiotic Resistance</span>
          </p>

          {/* Contact Quick Links */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href="tel:+19739605652" className="flex items-center gap-2 text-slate-600 hover:text-purple-700 transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm">+1 (973) 960-5652</span>
            </a>
            <a href="mailto:fencerjay1005@gmail.com" className="flex items-center gap-2 text-slate-600 hover:text-purple-700 transition-colors">
              <Mail className="w-4 h-4" />
              <span className="text-sm">fencerjay1005@gmail.com</span>
            </a>
            <a href="https://www.linkedin.com/in/jay-khandelwal-1005microbiology/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-600 hover:text-purple-700 transition-colors">
              <Linkedin className="w-4 h-4" />
              <span className="text-sm">LinkedIn</span>
            </a>
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Maryland, USA</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => scrollToSection('research')}
              className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-6 text-lg rounded-full shadow-lg"
            >
              View Research
            </Button>
            <Button
              onClick={() => scrollToSection('contact')}
              variant="outline"
              className="border-2 border-purple-700 text-purple-700 hover:bg-purple-50 px-8 py-6 text-lg rounded-full"
            >
              Get in Touch
            </Button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-slate-400 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}