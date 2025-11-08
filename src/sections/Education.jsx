import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Education() {
  const education = [
    {
      institution: "Johns Hopkins Bloomberg School of Public Health",
      degree: "Master of Science in Molecular Microbiology & Immunology",
      location: "Maryland, USA",
      graduation: "May 2026",
      achievements: [
        "Master's Tuition Scholarship (MTS)",
        "Graduate Certificate in Tropical Medicine",
        "Laboratory Animal Care & Handling Certification"
      ]
    },
    {
      institution: "Drew University",
      degree: "Bachelor of Science in Biochemistry & Molecular Biology",
      minor: "Business Minor",
      honors: "Cum Laude",
      location: "New Jersey, USA",
      graduation: "May 2024",
      achievements: [
        "Dean's List Recipient (6 semesters)",
        "President's Scholarship (2020-2024)",
        "National Chemistry Honor Society (Gamma Sigma Epsilon)",
        "Dr. Allen I. Laskin RISE Fellowship",
        "Dr. George deStevens Award for RISE"
      ]
    }
  ];

  const affiliations = [
    "American Society of Microbiology (ASM)",
    "Johns Hopkins AESP (Animal Exposure Surveillance Program)"
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-light text-slate-900 mb-6 text-center">Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-16" />

          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-semibold text-slate-900 mb-2">
                          {edu.institution}
                        </h3>
                        <p className="text-lg text-purple-700 mb-1">
                          {edu.degree}
                          {edu.honors && <span className="ml-2 text-amber-600">• {edu.honors}</span>}
                        </p>
                        {edu.minor && (
                          <p className="text-slate-600 mb-2">{edu.minor}</p>
                        )}
                        <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-4">
                          <span>{edu.location}</span>
                          <span>•</span>
                          <span>Graduation: {edu.graduation}</span>
                        </div>
                        
                        <div className="space-y-2">
                          {edu.achievements.map((achievement, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <Star className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                              <span className="text-slate-700">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Professional Affiliations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <h3 className="text-2xl font-semibold text-slate-900 mb-6 flex items-center gap-3">
              <Award className="w-6 h-6 text-purple-600" />
              Professional Affiliations
            </h3>
            <div className="flex flex-wrap gap-3">
              {affiliations.map((affiliation, index) => (
                <div
                  key={index}
                  className="px-6 py-3 rounded-full bg-white border-2 border-purple-200 text-slate-700 shadow-sm"
                >
                  {affiliation}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}