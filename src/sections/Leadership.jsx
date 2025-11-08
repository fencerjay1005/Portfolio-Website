import React from "react";
import { motion } from "framer-motion";
import { Users, Sword, Trophy, Camera, Music } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Leadership() {
  const leadership = [
    {
      organization: "South Asian Student Association",
      role: "Secretary",
      period: "2020-2021",
      achievements: [
        "Organized 30+ cultural and educational events promoting South Asian heritage",
        "Handled communications, outreach, and SGC coordination"
      ]
    },
    {
      organization: "South Asian Student Association",
      role: "Treasurer",
      period: "2021-2022",
      achievements: [
        "Managed $6,000+ budget",
        "Coordinated logistics and liaised with campus administration",
        "Ensured funding transparency and event success"
      ]
    },
    {
      organization: "Chemistry Society",
      role: "Treasurer",
      period: "2023-2024",
      achievements: [
        "Oversaw financial planning",
        "Contributed to event organization and long-term strategic planning"
      ]
    }
  ];

  const fencingAchievements = [
    "15+ years of national and international competition",
    "50+ State Championships",
    "20 National Titles",
    "Best Junior Player in the State Award",
    "Represented India at Cadet Asian Fencing Championships",
    "12+ national sports scholarships (School Games Federation of India)",
    "NCAA Division III fencer at Drew University",
    "D-level classification from USA Fencing"
  ];

  const interests = [
    { icon: Camera, text: "Photography" },
    { icon: Music, text: "Playing Ukulele" },
    { icon: Users, text: "International Travel" }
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
          <h2 className="text-5xl font-light text-slate-900 mb-6 text-center">Leadership & Extracurriculars</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-16" />

          {/* Student Leadership */}
          <div className="mb-16">
            <h3 className="text-3xl font-light text-slate-900 mb-8 flex items-center gap-3">
              <Users className="w-7 h-7 text-purple-600" />
              Student Leadership
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leadership.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <h4 className="text-lg font-semibold text-slate-900 mb-1">
                          {item.role}
                        </h4>
                        <p className="text-purple-700 font-medium">{item.organization}</p>
                        <p className="text-sm text-slate-500">{item.period}</p>
                      </div>
                      <div className="space-y-2">
                        {item.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-2 flex-shrink-0" />
                            <p className="text-sm text-slate-600">{achievement}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Competitive Fencing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-3xl font-light text-slate-900 mb-8 flex items-center gap-3">
              <Sword className="w-7 h-7 text-purple-600" />
              Competitive Fencing
            </h3>
            <Card className="border-none shadow-xl bg-gradient-to-br from-amber-50 to-orange-50">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-semibold text-slate-900 mb-2">
                      Student-Athlete (2009–Present)
                    </h4>
                    <p className="text-lg text-slate-700 mb-4">
                      100+ Medals including 50+ State Championships and 20 National Titles
                    </p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {fencingAchievements.map((achievement, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-2 h-2 rounded-full bg-amber-600 mt-2 flex-shrink-0" />
                          <p className="text-slate-700">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Personal Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-light text-slate-900 mb-8 text-center">Personal Interests</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {interests.map((interest, index) => {
                const Icon = interest.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 px-6 py-3 rounded-full bg-white border-2 border-purple-200 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <Icon className="w-5 h-5 text-purple-600" />
                    <span className="text-slate-700">{interest.text}</span>
                  </div>
                );
              })}
              <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-white border-2 border-purple-200 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-2xl">🍳</span>
                <span className="text-slate-700">Cooking Global Cuisines</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}