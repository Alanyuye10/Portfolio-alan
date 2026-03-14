"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      type: "work",
      title: "MERN Stack Intern",
      company: "Luminar Technolab",
      location: "Kochi, Kerala",
      period: "2024 - Present",
      description: [
        "Learning and working on MERN stack development",
        "Collaborating with team members on web application projects",
        "Gaining practical experience in coding, debugging, and project management",
      ],
      color: "from-accent-teal to-accent-cyan",
    },
  ];

  const education = [
    {
      type: "education",
      degree: "B.Tech in Computer Science and Engineering",
      institution: "APJ Abdul Kalam Technological University",
      period: "2020 - 2024",
      description: ["Specialized in web development and software engineering"],
      color: "from-accent-purple to-pink-500",
    },
    {
      type: "education",
      degree: "Higher Secondary Education",
      institution: "St. Antonys HSS Pudukad",
      period: "2018 - 2020",
      score: "70%",
      description: ["Focus on Science and Mathematics"],
      color: "from-pink-500 to-orange-500",
    },
    {
      type: "education",
      degree: "Secondary Education",
      institution: "Deepthi High School, Thalor",
      period: "2018",
      score: "98%",
      description: ["Outstanding academic performance"],
      color: "from-orange-500 to-yellow-500",
    },
  ];

  const TimelineItem = ({ item, index, isLast }: any) => (
    <motion.div
      className="relative flex gap-8"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
    >
      {/* Timeline Line */}
      <div className="relative flex flex-col items-center">
        {/* Icon */}
        <motion.div
          className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}
          whileHover={{ scale: 1.1 }}
        >
          {item.type === "work" ? (
            <Briefcase className="w-6 h-6 text-white" />
          ) : (
            <GraduationCap className="w-6 h-6 text-white" />
          )}
        </motion.div>

        {/* Vertical Line */}
        {!isLast && (
          <div className="w-0.5 h-full bg-gradient-to-b from-accent-teal to-accent-purple opacity-30 mt-2" />
        )}
      </div>

      {/* Content Card */}
      <motion.div
        className="flex-1 glass-effect p-6 rounded-2xl mb-8 hover:bg-white/10 transition-all"
        whileHover={{ scale: 1.02 }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">
              {item.title || item.degree}
            </h3>
            <p className="text-accent-teal font-semibold">
              {item.company || item.institution}
            </p>
            {item.location && (
              <p className="text-gray-400 text-sm">{item.location}</p>
            )}
          </div>
          {item.score && (
            <div className="glass-effect px-4 py-2 rounded-lg">
              <p className="text-accent-teal font-bold text-xl">{item.score}</p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 text-gray-400 mb-4">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">{item.period}</span>
        </div>

        <ul className="space-y-2">
          {item.description.map((desc: string, i: number) => (
            <li key={i} className="text-gray-400 flex items-start gap-2">
              <span className="text-accent-teal mt-1">•</span>
              <span>{desc}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );

  return (
    <section id="experience" className="section-container" ref={ref}>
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
              Experience & Education
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-teal to-accent-purple mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Work Experience */}
          <motion.h3
            className="text-3xl font-bold text-accent-teal mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Professional Experience
          </motion.h3>

          {experiences.map((exp, index) => (
            <TimelineItem
              key={index}
              item={exp}
              index={index}
              isLast={false}
            />
          ))}

          {/* Education */}
          <motion.h3
            className="text-3xl font-bold text-accent-teal mb-8 mt-16"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Education
          </motion.h3>

          {education.map((edu, index) => (
            <TimelineItem
              key={index}
              item={edu}
              index={index + experiences.length}
              isLast={index === education.length - 1}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;