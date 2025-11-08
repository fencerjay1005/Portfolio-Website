import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlaskConical, ChevronDown, ChevronUp, MapPin, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Research() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const research = [
    {
      institution: "Johns Hopkins School of Medicine",
      department: "Infectious Disease Department",
      location: "Baltimore, MD, USA",
      period: "October 2024 – Present",
      pi: "Dr. Gyanu Lamichhane",
      title: "Master's Thesis: Genes Conferring Resistance to Mycobacterium abscessus against β-lactams and Rifamycin",
      highlights: [
        "Investigating β-lactam and rifamycin resistance mechanisms in M. abscessus affecting immunocompromised and CF patients",
        "Isolated >100 rifabutin-resistant and 2 imipenem-resistant mutants; expanding collection to include cefoxitin-resistant strains",
        "Developed novel selection assays to identify resistant and persistent subpopulations under antibiotic stress",
        "Performing whole-genome sequencing with bioinformatic analyses including variant calling and SNP mapping",
        "Studying strain-to-strain heterogeneity and cross-resistance between β-lactams and macrolides",
        "Aims to uncover new resistance determinants and support development of diagnostic tools and multidrug strategies"
      ]
    },
    {
      institution: "Johns Hopkins Bloomberg School of Public Health",
      department: "Casadevall Lab",
      location: "Baltimore, MD, USA",
      period: "August 2025 – Present",
      pi: "Dr. Emma Camacho",
      title: "Vector Biology Project: Anopheles gambiae Egg Preservation",
      highlights: [
        "Contributing to malaria vector control research on mosquito egg preservation",
        "Investigating dietary supplementation with L-DOPA and N-acetylglucosamine for eggshell melanization enhancement",
        "Techniques: mosquito rearing, dietary assays, reproductive fitness testing, grayscale phenotyping, Uvitex 2B staining",
        "Midgut microbiota profiling using colony counts and 16S rRNA sequencing",
        "Developing cost-effective methods for egg storage with applications in insectary maintenance and gene drive programs"
      ]
    },
    {
      institution: "Drew University",
      department: "Microbiology Department",
      location: "Madison, NJ, USA",
      period: "August 2022 – May 2024",
      pi: "Dr. John Perkins",
      title: "Undergraduate Research: Metabolic Engineering of Bacillus subtilis for Riboflavin Production",
      highlights: [
        "Constructed mutant library and engineered double mutants resistant to azaguanine and decoyinine",
        "Enhanced metabolic flux toward Riboflavin (Vitamin B2) biosynthesis",
        "Performed DNA transformation into B. subtilis competent cells to assess recombinant stability",
        "Quantified purine intermediates using High-Performance Liquid Chromatography (HPLC)",
        "Isolated and characterized roseoflavin-resistant mutants from top-performing strains",
        "Gained expertise in bacterial genetics, strain engineering, and metabolite analysis"
      ]
    },
    {
      institution: "Drew University",
      department: "Immunology Department",
      location: "Madison, NJ, USA",
      period: "August 2022 – December 2022",
      pi: "Dr. Brianne Barker",
      title: "NF-κB-Mediated IL-6 Transcription in THP-1 Cells",
      highlights: [
        "Studied NF-κB-mediated transcription of IL-6 in THP-1 monocyte-derived cells",
        "Focused on innate immune sensors cGAS, IFI16, and STING",
        "Demonstrated essentiality of cGAS and IFI16 in innate immune response pathway",
        "Explored STING's non-coagulant functions"
      ]
    },
    {
      institution: "Drew University",
      department: "Biochemistry Department",
      location: "Madison, NJ, USA",
      period: "August 2022 – December 2022",
      pi: "Dr. Cristopher Fazen",
      title: "Enzymatic Properties of Yeast Alcohol Dehydrogenase (YADH)",
      highlights: [
        "Investigated chemical and kinetic properties of YADH in Saccharomyces cerevisiae",
        "Focused on role of disulfide bonds in enzymatic activity",
        "Techniques: YADH isolation, dialysis, ion-exchange chromatography, Bradford assay, SDS-PAGE",
        "Confirmed essentiality of disulfide bonds in maintaining enzymatic function"
      ]
    }
  ];

  return (
    <section id="research" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-light text-slate-900 mb-6 text-center">Research Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-16" />

          <div className="space-y-6">
            {research.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  <CardContent className="p-0">
                    <div
                      className="p-6 cursor-pointer bg-gradient-to-r from-white to-purple-50 hover:from-purple-50 hover:to-blue-50 transition-colors duration-300"
                      onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                          <FlaskConical className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xl font-semibold text-slate-900 mb-2">
                            {project.title}
                          </h3>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 mb-2">
                            <span className="font-medium text-purple-700">{project.institution}</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {project.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {project.period}
                            </span>
                          </div>
                          <p className="text-sm text-slate-500">
                            Principal Investigator: {project.pi}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="flex-shrink-0"
                        >
                          {expandedIndex === index ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </Button>
                      </div>
                    </div>

                    <AnimatePresence>
                      {expandedIndex === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-6 pt-2 bg-slate-50">
                            <div className="pl-16 space-y-3">
                              {project.highlights.map((highlight, i) => (
                                <div key={i} className="flex items-start gap-3">
                                  <div className="w-2 h-2 rounded-full bg-purple-600 mt-2 flex-shrink-0" />
                                  <p className="text-slate-700 leading-relaxed">{highlight}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}