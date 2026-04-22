'use client';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';

export const StickyResume = () => {
  return (
    <motion.a
      href="/Ananthu Ap.pdf"
      download
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex items-center justify-center gap-2 px-6 py-4 md:py-3 bg-primary text-white font-bold rounded-full shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] backdrop-blur-md transition-shadow"
    >
      <FileText size={20} />
      <span className="hidden md:inline">Download Resume</span>
    </motion.a>
  );
};
