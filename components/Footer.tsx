"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-dark-card border-t border-dark-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.p
            className="text-gray-400 flex items-center justify-center gap-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            © {new Date().getFullYear()} Alan Yuye. Built with{" "}
            <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" /> and{" "}
            <span className="text-accent-teal font-semibold">Next.js</span>
          </motion.p>
          <motion.p
            className="text-gray-500 text-sm mt-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Designed & Developed with passion
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;