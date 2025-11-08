import React from "react";
import { motion } from "framer-motion";
import { Microscope, Award, Globe } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: Microscope,
      title: "Research Focus",
      description: "Investigating antibiotic resistance mechanisms in Mycobacterium abscessus"
    },
    {
      icon: Award,
      title: "Academic Excellence",
      description: "Master's Tuition Scholarship recipient, Dean's List (6 semesters)"
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Contributing to vector biology and tropical medicine research"
    }
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-light text-slate-900 mb-6 text-center">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-12" />

          <p className="text-lg text-slate-600 leading-relaxed max-w-4xl mx-auto text-center mb-16">
            I am a passionate molecular microbiologist pursuing a Master's degree at Johns Hopkins Bloomberg School 
            of Public Health. My research focuses on understanding and combating antibiotic resistance in 
            non-tuberculous mycobacteria, with the goal of developing novel diagnostic tools and treatment strategies 
            for drug-resistant infections. With extensive laboratory experience spanning molecular biology, 
            microbiology, and immunology, I am committed to advancing infectious disease research and translating 
            findings into real-world healthcare solutions.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}