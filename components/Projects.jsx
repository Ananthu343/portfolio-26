'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ExternalLink, Github, Code, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 'devglow',
    title: 'DevGlow',
    subtitle: 'Full-Stack Developer Platform',
    desc: 'A comprehensive platform for developers featuring real-time collaboration, resource sharing, and community-driven knowledge base. Engineered for high performance and seamless user experience.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
    githubUrl: "https://github.com/Ananthu343/DevGlow",
    details: [
      { label: 'Security', value: 'JWT Role-Based Authorization' },
      { label: 'Architecture', value: 'Repository Pattern' },
      { label: 'Real-time', value: 'WebSocket Integration' }
    ]
  },
  {
    id: 'makeitgreen',
    title: 'MakeItGreen',
    subtitle: 'Sustainable E-Commerce Hub',
    desc: 'An eco-friendly marketplace focusing on zero-waste products. Features complex inventory management, distinct vendor and buyer portals, and robust payment integrations.',
    tech: ['Express.js', 'EJS', 'MongoDB', 'Redis'],
    githubUrl: "https://github.com/Ananthu343/MakeItGreen",
    details: [
      { label: 'Rendering', value: 'EJS Dynamic Server Rendering' },
      { label: 'State', value: 'Session & Redis Caching' },
      { label: 'Payments', value: 'Stripe API Webhooks' }
    ]
  },
  {
    id: 'taskmanager',
    title: 'Task Manager',
    subtitle: 'Serverless Multi-Tenant Platform',
    desc: 'A high-performance, multi-tenant task management platform engineered to demonstrate advanced backend capabilities and robust cloud architecture. It leverages an AWS Serverless data pipeline with SQS, Lambda, and Node.js workers to seamlessly offload heavy computational workloads. Paired with real-time WebSocket integrations, advanced PostgreSQL JSONB schema, and secure JWT-based data isolation.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'AWS Lambda', 'SQS', 'S3', 'RDS', 'EC2'],
    githubUrls: [
      { label: 'Client', url: 'https://github.com/Ananthu343/task-manager-client' },
      { label: 'API', url: 'https://github.com/Ananthu343/task-manager-api' },
      { label: 'Socket', url: 'https://github.com/Ananthu343/task-manager-socket' },
      { label: 'Lambda', url: 'https://github.com/Ananthu343/task-manager-lambda' }
    ],
    liveUrl: "https://task-manager.in",
    details: [
      { label: 'Cloud Architecture', value: 'AWS Lambda, SQS & S3 & RDS & EC2' },
      { label: 'Real-time', value: 'Socket.IO Live Updates' },
      { label: 'Database', value: 'PostgreSQL & pg Pool' }
    ]
  }
];

export const Projects = () => {
  const [activeId, setActiveId] = useState(null);

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.8 }}
          className="text-4xl md:text-5xl font-bold outfit-font tracking-tight text-white mb-4"
        >
          Selected Works
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: "100px" }}
          viewport={{ once: false, amount: 0.8 }}
          className="h-1 bg-primary mx-auto rounded-full"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            layoutId={`card-${project.id}`}
            onClick={() => setActiveId(project.id)}
            className="glass p-8 cursor-pointer group hover:border-primary/50 transition-colors h-[400px] flex flex-col justify-between relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors pointer-events-none" />
            
            <div className="relative z-10">
              <motion.h3 layoutId={`title-${project.id}`} className="text-3xl font-bold text-white outfit-font mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </motion.h3>
              <motion.p layoutId={`subtitle-${project.id}`} className="text-gray-400 font-medium mb-6">
                {project.subtitle}
              </motion.p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map(t => (
                  <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex items-center text-primary font-medium gap-2 mt-auto">
              Inspect Architecture <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </div>
          </motion.div>
        ))}

        {/* Modal Overlay / Expanded View */}
        <AnimatePresence>
          {activeId && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                onClick={() => setActiveId(null)}
              />
              <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
                {projects.filter(p => p.id === activeId).map(project => (
                  <motion.div
                    key="modal"
                    layoutId={`card-${project.id}`}
                    className="glass bg-surface/90 border border-primary/30 w-full max-w-3xl overflow-hidden pointer-events-auto relative"
                  >
                    <button 
                      onClick={() => setActiveId(null)}
                      className="absolute top-6 right-6 text-gray-400 hover:text-white z-20"
                    >
                      ✕
                    </button>
                    
                    <div className="p-8 md:p-12">
                      <motion.h3 layoutId={`title-${project.id}`} className="text-4xl md:text-5xl font-bold text-white outfit-font mb-2">
                        {project.title}
                      </motion.h3>
                      <motion.p layoutId={`subtitle-${project.id}`} className="text-primary text-xl font-medium mb-8">
                        {project.subtitle}
                      </motion.p>

                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <p className="text-gray-300 text-lg leading-relaxed mb-10">
                          {project.desc}
                        </p>

                        <div className="border-t border-white/10 pt-8 mt-8">
                          <h4 className="text-white font-bold text-lg flex items-center gap-2 mb-6 outfit-font">
                            <Code className="text-primary" /> Technical Implementations
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {project.details.map((detail, idx) => (
                              <div key={idx} className="bg-black/30 border border-white/5 p-4 rounded-xl">
                                <span className="block text-xs text-gray-500 uppercase tracking-wider mb-1">{detail.label}</span>
                                <span className="block text-gray-200 font-medium">{detail.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 mt-10">
                          {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                              <ExternalLink size={18} /> Live Demo
                            </a>
                          )}
                          {project.githubUrls ? (
                            project.githubUrls.map((repo, idx) => (
                              <a key={idx} href={repo.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-3 bg-transparent border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors text-sm">
                                <Github size={18} /> {repo.label}
                              </a>
                            ))
                          ) : (
                            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-transparent border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
                              <Github size={18} /> Repository
                            </a>
                          )}
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
