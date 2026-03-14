"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Server, Smartphone } from "lucide-react";
import { SiReact, SiMongodb, SiNodedotjs, SiExpress } from "react-icons/si";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Food Ordering Platform",
      description: "Full-stack food delivery platform with user-friendly frontend, admin panel, and backend server. Integrated Stripe payment gateway for secure transactions.",
      features: [
        "User authentication & authorization",
        "Shopping cart functionality",
        "Online payment with Stripe",
        "Order status tracking",
        "Admin dashboard",
      ],
      tech: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "Express", icon: SiExpress, color: "#000000" },
        { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      ],
      gradient: "from-accent-teal to-accent-cyan",
      icon: Smartphone,
      links: {
        github: "#",
        live: "#",
      },
    },
    {
      title: "Serverless Task Manager",
      description: "AWS-based serverless task management application with real-time tracking, automatic scaling, and enhanced cost efficiency.",
      features: [
        "Task creation & prioritization",
        "Real-time tracking",
        "AWS Lambda integration",
        "API Gateway routing",
        "RDS database",
      ],
      tech: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      ],
      gradient: "from-accent-purple to-pink-500",
      icon: Server,
      links: {
        github: "#",
        live: "#",
      },
    },
  ];

  return (
    <section id="projects" className="section-container bg-dark-card/30" ref={ref}>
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
              Featured Projects
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-teal to-accent-purple mx-auto"></div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group glass-effect rounded-2xl overflow-hidden hover:bg-white/10 transition-all"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Project Header */}
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

              <div className="p-6">
                {/* Title & Icon */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-accent-teal transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${project.gradient}`}>
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-accent-teal font-semibold mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-gray-400 flex items-start gap-2 text-sm">
                        <span className="text-accent-teal mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mb-6">
                  <h4 className="text-accent-teal font-semibold mb-3">Tech Stack:</h4>
                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((tech, i) => (
                      <div
                        key={i}
                        className="glass-effect px-3 py-2 rounded-lg flex items-center gap-2"
                      >
                        <tech.icon className="w-4 h-4" style={{ color: tech.color }} />
                        <span className="text-gray-300 text-sm">{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <motion.a
                    href={project.links.github}
                    className="flex-1 glass-effect px-4 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-all group/link"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github className="w-5 h-5 text-gray-400 group-hover/link:text-accent-teal transition-colors" />
                    <span className="text-gray-300 group-hover/link:text-white transition-colors">Code</span>
                  </motion.a>
                  <motion.a
                    href={project.links.live}
                    className="flex-1 bg-gradient-to-r from-accent-teal to-accent-cyan px-4 py-3 rounded-lg flex items-center justify-center gap-2 text-dark-bg font-semibold shadow-lg shadow-accent-teal/50"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span>Live Demo</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* More Projects CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.a
            href="https://github.com/Alanyuye10"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass-effect px-8 py-4 rounded-lg hover:bg-white/10 transition-all group"
            whileHover={{ scale: 1.05 }}
          >
            <Github className="w-5 h-5 text-accent-teal" />
            <span className="text-gray-300 group-hover:text-white transition-colors">
              View More on GitHub
            </span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;