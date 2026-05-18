'use client';
import { motion } from 'framer-motion';
import { Layers, Server, Code2, Cpu, Database, Blocks } from 'lucide-react';

export const SkillsBento = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold outfit-font tracking-tight text-white mb-4"
        >
          System Mastery
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: "100px" }}
          viewport={{ once: true }}
          className="h-1 bg-primary mx-auto rounded-full"
        />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(250px,auto)]"
      >
        {/* Languages Card - spans 2 cols */}
        <motion.div variants={itemVariants} className="md:col-span-2 glass p-8 relative overflow-hidden group hover:border-primary/50 transition-colors">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Code2 size={120} />
          </div>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 outfit-font">Core Languages</h3>
              <p className="text-gray-400">The foundation of robust logic and type-safety.</p>
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              <span className="px-4 py-2 bg-black/40 border border-white/10 rounded-lg font-medium text-blue-400">JavaScript (ES6+)</span>
              <span className="px-4 py-2 bg-black/40 border border-white/10 rounded-lg font-medium text-blue-500">TypeScript</span>
              <span className="px-4 py-2 bg-black/40 border border-white/10 rounded-lg font-medium text-gray-400">C / Java / Python</span>
            </div>
          </div>
        </motion.div>

        {/* MERN Stack Card - spans 2 cols */}
        <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2 glass p-8 relative overflow-hidden group hover:border-primary/50 transition-colors bg-gradient-to-br from-surface to-primary/5">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Database size={120} />
          </div>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 outfit-font flex items-center gap-2">
                <Server className="text-primary" /> The MERN Stack
              </h3>
              <p className="text-gray-400">End-to-end full-stack architectures built for scalability.</p>
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              <span className="px-4 py-2 bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg font-medium">MongoDB</span>
              <span className="px-4 py-2 bg-gray-500/10 border border-gray-500/30 text-gray-300 rounded-lg font-medium">Express.js</span>
              <span className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg font-medium">React.js</span>
              <span className="px-4 py-2 bg-green-600/10 border border-green-600/30 text-green-500 rounded-lg font-medium">Node.js</span>
            </div>
          </div>
        </motion.div>

        {/* State Management - spans 1 col */}
        <motion.div variants={itemVariants} className="glass p-8 relative overflow-hidden group hover:border-primary/50 transition-colors">
          <Cpu className="text-purple-400 mb-4" size={32} />
          <h3 className="text-xl font-bold text-white mb-2 outfit-font">State & Data</h3>
          <ul className="space-y-3 mt-4">
            <li className="text-gray-400 flex items-center gap-2">• Redux Toolkit</li>
            <li className="text-gray-400 flex items-center gap-2">• React Query</li>
            <li className="text-gray-400 flex items-center gap-2">• PostgreSQL</li>
            <li className="text-gray-400 flex items-center gap-2">• Zustand</li>
          </ul>
        </motion.div>

        {/* UI Frameworks - spans 2 col on tablet, 1 col on desktop */}
        <motion.div variants={itemVariants} className="glass p-8 relative overflow-hidden group hover:border-primary/50 transition-colors md:col-span-2 lg:col-span-1">
          <Layers className="text-pink-400 mb-4" size={32} />
          <h3 className="text-xl font-bold text-white mb-2 outfit-font">UI Systems</h3>
          <ul className="space-y-3 mt-4">
            <li className="text-gray-400 flex items-center gap-2">• Tailwind CSS</li>
            <li className="text-gray-400 flex items-center gap-2">• Material UI (MUI)</li>
            <li className="text-gray-400 flex items-center gap-2">• Shadcn UI</li>
            <li className="text-gray-400 flex items-center gap-2">• Framer Motion</li>
          </ul>
        </motion.div>

        {/* Architecture - spans 2 cols */}
        <motion.div variants={itemVariants} className="md:col-span-3 lg:col-span-2 glass p-8 relative overflow-hidden group hover:border-primary/50 transition-colors">
          <div className="relative z-10">
            <Blocks className="text-orange-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2 outfit-font">Advanced Architecture</h3>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Implementing enterprise patterns including Repository Pattern, WebSockets, Message Queues, and server-side operations.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs bg-white/5 px-2 py-1 rounded text-orange-300 border border-orange-500/20">Socket.IO</span>
              <span className="text-xs bg-white/5 px-2 py-1 rounded text-red-300 border border-red-500/20">Redis</span>
              <span className="text-xs bg-white/5 px-2 py-1 rounded text-orange-400 border border-orange-500/20">RabbitMQ</span>
              <span className="text-xs bg-white/5 px-2 py-1 rounded text-purple-300 border border-purple-500/20">JWT Auth</span>
              <span className="text-xs bg-white/5 px-2 py-1 rounded text-yellow-300 border border-yellow-500/20">AWS Lambda / SQS / S3 / RDS / EC2</span>
              <span className="text-xs bg-white/5 px-2 py-1 rounded text-blue-300 border border-blue-500/20">GitHub Actions</span>
              <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300 border border-gray-500/20">Zod</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
