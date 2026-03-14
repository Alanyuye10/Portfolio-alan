"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Shield, Code, Users } from "lucide-react";

const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certifications = [
    {
      title: "Cyber Security Cadet - Ethical Hacking",
      organization: "KKEM Technovalley & Udemy",
      duration: "3 Months",
      year: "2024",
      icon: Shield,
      gradient: "from-red-500 to-orange-500",
      description: "Comprehensive training in cybersecurity fundamentals and ethical hacking techniques",
    },
    {
      title: "Python Django Web Development",
      organization: "Zuike Infotech, Thrissur",
      duration: "4 Months",
      year: "2024",
      icon: Code,
      gradient: "from-accent-teal to-accent-cyan",
      description: "Advanced web development with Python Django framework",
    },
    {
      title: "National Cadet Corps (NCC)",
      organization: "NCC",
      duration: "Completed",
      year: "2020",
      icon: Users,
      gradient: "from-accent-purple to-pink-500",
      description: "Leadership, discipline, and teamwork skills through military training",
    },
  ];

  return (
    <section id="certifications" className="section-container" ref={ref}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-accent-teal to-accent-purple bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-teal to-accent-purple mx-auto"></div>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="glass-effect rounded-2xl overflow-hidden hover:bg-white/10 transition-all group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Gradient Header */}
              <div className={`h-32 bg-gradient-to-br ${cert.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <cert.icon className="w-16 h-16 text-white drop-shadow-lg" />
                  </motion.div>
                </div>

                {/* Year Badge */}
                <div className="absolute top-4 right-4 glass-effect px-3 py-1 rounded-full">
                  <span className="text-white font-bold text-sm">{cert.year}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-teal transition-colors">
                  {cert.title}
                </h3>

                <p className="text-accent-teal font-semibold mb-2">
                  {cert.organization}
                </p>

                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400 text-sm">{cert.duration}</span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Achievement Badge */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 glass-effect px-6 py-4 rounded-full">
            <Award className="w-6 h-6 text-accent-teal" />
            <span className="text-gray-300">
              Committed to <span className="text-accent-teal font-semibold">Continuous Learning</span> and Professional Development
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Certifications;