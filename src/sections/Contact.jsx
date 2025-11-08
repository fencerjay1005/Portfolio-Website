import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Contact() {
  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "fencerjay1005@gmail.com",
      href: "mailto:fencerjay1005@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (973) 960-5652",
      href: "tel:+19739605652"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Jay Khandelwal",
      href: "https://www.linkedin.com/in/jay-khandelwal-1005microbiology/"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Maryland, USA"
    }
  ];

  const references = [
    {
      name: "Dr. Gyanu Lamichhane",
      title: "Infectious Disease Division, Johns Hopkins School of Medicine",
      email: "gyanu@jhu.edu"
    },
    {
      name: "Dr. Emma Camacho",
      title: "Department of Molecular Microbiology & Immunology, Johns Hopkins Bloomberg School of Public Health",
      email: "ecamach2@jhmi.edu"
    },
    {
      name: "Dr. John Perkins",
      title: "RISE Fellow, Drew University",
      email: "jperkins@drew.edu"
    }
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900 text-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-light mb-6 text-center">Get in Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-400 mx-auto mb-16" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contacts.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {contact.href ? (
                    <a
                      href={contact.href}
                      target={contact.href.startsWith('http') ? '_blank' : undefined}
                      rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block h-full"
                    >
                      <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 bg-white/10 backdrop-blur-sm hover:bg-white/20 h-full">
                        <CardContent className="p-6 text-center">
                          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <p className="text-sm text-white/70 mb-1">{contact.label}</p>
                          <p className="font-medium">{contact.value}</p>
                        </CardContent>
                      </Card>
                    </a>
                  ) : (
                    <Card className="border-none shadow-xl bg-white/10 backdrop-blur-sm h-full">
                      <CardContent className="p-6 text-center">
                        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-sm text-white/70 mb-1">{contact.label}</p>
                        <p className="font-medium">{contact.value}</p>
                      </CardContent>
                    </Card>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* References */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-light mb-8 flex items-center justify-center gap-3">
              <FileText className="w-7 h-7" />
              References
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {references.map((ref, index) => (
                <Card key={index} className="border-none shadow-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-semibold mb-2">{ref.name}</h4>
                    <p className="text-sm text-white/80 mb-3">{ref.title}</p>
                    <a
                      href={`mailto:${ref.email}`}
                      className="text-sm text-amber-400 hover:text-amber-300 transition-colors"
                    >
                      {ref.email}
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Footer */}
          <div className="mt-16 text-center text-white/60">
            <p>© 2025 Jay Khandelwal. All rights reserved.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}