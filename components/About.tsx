"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Rocket, Users, Trophy } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Code2,
      title: "Quick Learner",
      description: "Adaptable to new technologies and frameworks",
    },
    {
      icon: Rocket,
      title: "Problem Solver",
      description: "Strong analytical and debugging skills",
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Excellent communication and collaboration",
    },
    {
      icon: Trophy,
      title: "Dedicated",
      description: "Committed to continuous learning and growth",
    },
  ];

  return (
    <section id="about" className="section-container" ref={ref}>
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
              About Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-teal to-accent-purple mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Glowing border effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent-teal to-accent-purple rounded-2xl blur-xl opacity-50"></div>

              {/* Image container */}
              <div className="relative glass-effect rounded-2xl p-1 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-dark-card to-dark-bg rounded-2xl flex items-center justify-center">
                  {/* Placeholder - replace with your image */}
                  <div className="w-full h-full bg-gradient-to-br from-accent-teal/20 to-accent-purple/20 rounded-2xl flex items-center justify-center text-6xl font-bold text-accent-teal">
                    AY
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-3xl font-bold mb-4 text-accent-teal">
              Full Stack Developer
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I&apos;m a passionate <strong className="text-white">B.Tech Computer Science and Engineering graduate</strong> from 
              APJ Abdul Kalam Technological University with a strong foundation in web development. 
              Currently working as a <strong className="text-accent-cyan">MERN Stack Intern at Luminar Technolab, Kochi</strong>, 
              I&apos;m focused on building scalable and user-friendly web applications.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              My journey in tech is driven by curiosity and a commitment to excellence. I enjoy tackling 
              complex problems, learning new technologies, and collaborating with teams to create 
              impactful digital solutions.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="glass-effect p-4 rounded-lg">
                <p className="text-accent-teal font-bold text-2xl">2024</p>
                <p className="text-gray-400 text-sm">Graduated</p>
              </div>
              <div className="glass-effect p-4 rounded-lg">
                <p className="text-accent-teal font-bold text-2xl">10+</p>
                <p className="text-gray-400 text-sm">Projects</p>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  className="glass-effect p-4 rounded-lg hover:bg-white/10 transition-all group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <item.icon className="w-8 h-8 text-accent-teal mb-2 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;