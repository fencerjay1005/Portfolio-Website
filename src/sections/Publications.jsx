import React from "react";
import { motion } from "framer-motion";
import { FileText, Presentation, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Publications() {
  const publications = [
    {
      authors: "Howe RA, Rimal B, Khandelwal J, Panthi C, Lamichhane G",
      title: "Efficacies of sequenced monotherapies of Mycobacterium avium lung infection in mouse",
      journal: "Antimicrobial Agents and Chemotherapy",
      year: "2025",
      status: "Submitted"
    }
  ];

  const presentations = [
    {
      event: "Drew University Senior Capstone Research Presentation",
      location: "NJ, USA",
      date: "May 2024",
      title: "Multiplex Diagnostic Kit for Foodborne Pathogens",
      description: "Presented novel concept for simultaneous detection of Salmonella, ETEC, Listeria, and Pseudomonas using lateral flow immunoassay with simplified sample prep for low-resource and industrial settings"
    },
    {
      event: "Day of Scholars - Drew University",
      location: "NJ, USA",
      date: "April 2024",
      title: "Screening B. subtilis Double Mutants for Optimized Riboflavin Biosynthesis",
      description: "Presented findings from Drew Summer Science Institute on genetic engineering and HPLC analysis",
      link: "https://docs.google.com/presentation/d/1vl03Rvm7TyZGOIGnEfDjWB7PdmISLhXQ/edit?usp=sharing&ouid=114186711009777433134&rtpof=true&sd=true"
    },
    {
      event: "Independent Colleges Union New Jersey (ICUNJ)",
      location: "NJ, USA",
      date: "March 2024",
      title: "Purine Profiling and DNA Transformation in Azaguanine-Decoyinine Double Mutants",
      description: "Presented independent research on B. subtilis metabolic engineering for improved Riboflavin production",
      link: "https://docs.google.com/presentation/d/1hpYKJWxsNPpF5LCrqCZczJ3r2HrCEuEH/edit?usp=sharing&ouid=114186711009777433134&rtpof=true&sd=true"
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-slate-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-light text-slate-900 mb-6 text-center">Publications & Presentations</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-16" />

          {/* Publications */}
          <div className="mb-16">
            <h3 className="text-3xl font-light text-slate-900 mb-8 flex items-center gap-3">
              <FileText className="w-7 h-7 text-purple-600" />
              Publications
            </h3>
            <div className="space-y-4">
              {publications.map((pub, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-slate-700 mb-2">
                            {pub.authors}
                          </p>
                          <h4 className="text-lg font-semibold text-slate-900 mb-2">
                            {pub.title}
                          </h4>
                          <p className="text-purple-700 font-medium">
                            {pub.journal}, {pub.year}
                          </p>
                          <span className="inline-block mt-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm">
                            {pub.status}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Research Symposiums */}
          <div>
            <h3 className="text-3xl font-light text-slate-900 mb-8 flex items-center gap-3">
              <Presentation className="w-7 h-7 text-purple-600" />
              Research Symposiums
            </h3>
            <div className="space-y-4">
              {presentations.map((pres, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                          <Presentation className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <h4 className="text-lg font-semibold text-slate-900">
                              {pres.title}
                            </h4>
                            {pres.link && (
                              <a
                                href={pres.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-purple-600 hover:text-purple-800 transition-colors flex-shrink-0"
                              >
                                <span className="text-sm">View Poster</span>
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                          <p className="text-purple-700 font-medium mb-2">
                            {pres.event}
                          </p>
                          <div className="flex gap-4 text-sm text-slate-500 mb-3">
                            <span>{pres.location}</span>
                            <span>•</span>
                            <span>{pres.date}</span>
                          </div>
                          <p className="text-slate-600 leading-relaxed">
                            {pres.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Innovation Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <Card className="border-none shadow-xl bg-gradient-to-br from-amber-50 to-orange-50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                  Innovation & Translational Projects
                </h3>
                <h4 className="text-xl text-purple-700 font-semibold mb-3">
                  Multiplex Diagnostic Kit for Foodborne Pathogens (Concept Stage)
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  Conceived an independent idea for a low-cost, field-deployable diagnostic kit capable of 
                  simultaneously detecting major foodborne pathogens (e.g., Salmonella, ETEC, Listeria, Pseudomonas). 
                  The concept integrates lateral flow immunoassay principles with simplified sample prep, aimed at 
                  improving rapid pathogen detection in low-resource and industrial food safety settings.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}