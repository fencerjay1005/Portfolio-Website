import React, { useState } from "react";
import { motion } from "framer-motion";
import { Dna, Microscope, TestTube, Activity, Beaker, Syringe } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function Skills() {
  const skillCategories = [
    {
      id: "molecular",
      name: "Molecular Biology",
      icon: Dna,
      color: "from-purple-600 to-blue-600",
      skills: [
        "PCR, RT-PCR, qPCR",
        "gDNA isolation",
        "Competent cell preparation",
        "DNA transformation",
        "Agarose gel electrophoresis",
        "Mutagenesis",
        "Genetic engineering",
        "Whole genome sequencing",
        "Comparative genomic analysis"
      ]
    },
    {
      id: "microbiology",
      name: "Microbiology",
      icon: Microscope,
      color: "from-blue-600 to-cyan-600",
      skills: [
        "Bacterial culture and isolation",
        "MIC and MBC assays",
        "Antibiotic resistance mutant isolation",
        "Aseptic technique",
        "Serial dilution plating",
        "Strain engineering",
        "ELISA",
        "Antibiotic susceptibility testing",
        "BSL-2 work"
      ]
    },
    {
      id: "biochemistry",
      name: "Biochemistry",
      icon: TestTube,
      color: "from-cyan-600 to-teal-600",
      skills: [
        "SDS-PAGE",
        "Western blotting",
        "Bradford assay",
        "Ion-exchange chromatography",
        "Protein activity testing",
        "Yeast enzymology (YADH)",
        "Spectroscopy (NMR, IR, Mass)",
        "X-ray diffraction"
      ]
    },
    {
      id: "analytical",
      name: "Analytical Techniques",
      icon: Activity,
      color: "from-teal-600 to-green-600",
      skills: [
        "High-performance liquid chromatography (HPLC)",
        "Purine and pyrimidine quantification",
        "Immunoassay development",
        "Diagnostic assay conceptualization",
        "Lateral flow assays (LFA)",
        "PCR-based diagnostic tools"
      ]
    },
    {
      id: "cell",
      name: "Cell Culture & Immunology",
      icon: Beaker,
      color: "from-green-600 to-lime-600",
      skills: [
        "Mammalian cell culture (THP-1)",
        "Tissue dissociation",
        "Flow cytometry",
        "Cytokine assays",
        "Innate immune stimulation",
        "cGAS/STING/IFI16 pathway analysis"
      ]
    },
    {
      id: "invivo",
      name: "In Vivo Techniques",
      icon: Syringe,
      color: "from-lime-600 to-amber-600",
      skills: [
        "Basic mice handling and care",
        "Infection modeling",
        "Antibiotic administration",
        "Tissue collection for microbiological assays",
        "Mosquito handling and rearing",
        "Laboratory animal care certification"
      ]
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
          <h2 className="text-5xl font-light text-slate-900 mb-6 text-center">Laboratory Skills</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-16" />

          <Tabs defaultValue="molecular" className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 bg-transparent h-auto mb-12">
              {skillCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white border-2 border-purple-200 rounded-xl p-4 h-auto flex flex-col items-center gap-2 hover:border-purple-400 transition-all"
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-sm font-medium text-center">{category.name}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <TabsContent key={category.id} value={category.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="bg-gradient-to-br from-slate-50 to-purple-50 rounded-2xl p-8 shadow-lg"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-3xl font-semibold text-slate-900">{category.name}</h3>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {category.skills.map((skill, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.05 }}
                          className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className="w-2 h-2 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0" />
                          <span className="text-slate-700">{skill}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </TabsContent>
              );
            })}
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}