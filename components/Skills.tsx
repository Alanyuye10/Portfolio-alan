"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  SiHtml5, SiCss, SiJavascript, SiReact, SiNodedotjs, 
  SiMongodb, SiExpress, SiMysql, SiPython, SiDjango,
  SiFigma, SiGithub, SiGit, SiTailwindcss
} from "react-icons/si";
import { Code2, Server, Palette, Wrench } from "lucide-react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      category: "Frontend Development",
      icon: Code2,
      color: "from-accent-teal to-accent-cyan",
      skills: [
        { name: "HTML5", icon: SiHtml5, level: 90 },
        { name: "CSS3", icon: SiCss, level: 85 },
        { name: "JavaScript", icon: SiJavascript, level: 80 },
        { name: "React", icon: SiReact, level: 85 },
        { name: "Tailwind", icon: SiTailwindcss, level: 80 },
      ],
    },
    {
      category: "Backend Development",
      icon: Server,
      color: "from-accent-purple to-pink-500",
      skills: [
        { name: "Node.js", icon: SiNodedotjs, level: 75 },
        { name: "Express", icon: SiExpress, level: 75 },
        { name: "MongoDB", icon: SiMongodb, level: 80 },
        { name: "SQL", icon: SiMysql, level: 70 },
        { name: "Python", icon: SiPython, level: 65 },
      ],
    },
    {
      category: "Tools & Design",
      icon: Palette,
      color: "from-pink-500 to-orange-500",
      skills: [
        { name: "Figma", icon: SiFigma, level: 75 },
        { name: "Git", icon: SiGit, level: 80 },
        { name: "GitHub", icon: SiGithub, level: 85 },
      ],
    },
  ];

  const softSkills = [
    "Quick Learning",
    "Effective Communication",
    "Teamwork",
    "Problem Solving",
    "Time Management",
    "Adaptability",
    "Decision Making",
    "Multitasking",
  ];

  return (
    <section id="skills" className="section-container bg-dark-card/30" ref={ref}>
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
              Skills & Expertise
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-teal to-accent-purple mx-auto"></div>
        </motion.div>

        {/* Technical Skills */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              className="glass-effect p-6 rounded-2xl hover:bg-white/10 transition-all"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIndex * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color}`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{category.category}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <skill.icon className="w-5 h-5 text-accent-teal" />
                        <span className="text-gray-300">{skill.name}</span>
                      </div>
                      <span className="text-accent-teal text-sm font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-dark-bg rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: catIndex * 0.2 + skillIndex * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-center mb-8 text-accent-teal">
            Soft Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {softSkills.map((skill, index) => (
              <motion.div
                key={index}
                className="glass-effect p-4 rounded-lg text-center hover:bg-white/10 transition-all"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.9 + index * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                <p className="text-gray-300 font-medium">{skill}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;