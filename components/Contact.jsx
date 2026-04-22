'use client';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, ArrowUpRight } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto text-center relative">
      <motion.div 
        className="glass p-12 md:p-20 relative overflow-hidden group border-primary/20 hover:border-primary/50 transition-all duration-500 rounded-3xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        
        <h2 className="text-4xl md:text-6xl font-bold outfit-font text-white mb-4">Let&apos;s Build Together</h2>
        <p className="text-xl text-primary font-medium mb-12">Available for new opportunities.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <a href="mailto:ananthuap48@gmail.com" className="flex items-center justify-between p-6 bg-black/40 border border-white/10 rounded-2xl hover:bg-white/5 hover:border-primary/50 transition-colors group/link">
            <div className="flex items-center gap-4 text-gray-300 group-hover/link:text-white">
              <Mail className="text-blue-400" />
              <span className="font-medium">Email</span>
            </div>
            <ArrowUpRight className="text-gray-600 group-hover/link:text-primary transition-colors" size={20} />
          </a>
          
          <a href="tel:+919495204766" className="flex items-center justify-between p-6 bg-black/40 border border-white/10 rounded-2xl hover:bg-white/5 hover:border-primary/50 transition-colors group/link">
            <div className="flex items-center gap-4 text-gray-300 group-hover/link:text-white">
              <Phone className="text-green-400" />
              <span className="font-medium">Phone</span>
            </div>
            <ArrowUpRight className="text-gray-600 group-hover/link:text-primary transition-colors" size={20} />
          </a>
          
          <a href="https://linkedin.com/in/ananthu-ap-ab33a5282" target="_blank" rel="noreferrer" className="flex items-center justify-between p-6 bg-black/40 border border-white/10 rounded-2xl hover:bg-white/5 hover:border-primary/50 transition-colors group/link">
            <div className="flex items-center gap-4 text-gray-300 group-hover/link:text-white">
              <Linkedin className="text-blue-500" />
              <span className="font-medium">LinkedIn</span>
            </div>
            <ArrowUpRight className="text-gray-600 group-hover/link:text-primary transition-colors" size={20} />
          </a>
          
          <a href="https://github.com/Ananthu343" target="_blank" rel="noreferrer" className="flex items-center justify-between p-6 bg-black/40 border border-white/10 rounded-2xl hover:bg-white/5 hover:border-primary/50 transition-colors group/link">
            <div className="flex items-center gap-4 text-gray-300 group-hover/link:text-white">
              <Github className="text-white" />
              <span className="font-medium">GitHub</span>
            </div>
            <ArrowUpRight className="text-gray-600 group-hover/link:text-primary transition-colors" size={20} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};
