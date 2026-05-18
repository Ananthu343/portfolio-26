'use client';
import { motion } from 'framer-motion';
import { Terminal, Cloud, Server, Cpu, Database, Activity, GitBranch } from 'lucide-react';
import { useState, useEffect } from 'react';

export const DevOpsConsole = () => {
  const [logs, setLogs] = useState([]);

  const commands = [
    { cmd: 'docker ps', output: 'CONTAINER ID   IMAGE      STATUS\nb9f2d1e   redis      Up 2 days\n7a4d9c2   nginx      Up 2 days' },
    { cmd: 'aws s3 ls', output: '2025-10-01 12:00:00 ananthu-bucket-prod' },
    { cmd: 'systemctl status', output: '● Node.js API Service - Active (running)' },
    { cmd: 'git pull origin main', output: 'Fast-forward\n src/app.js | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)' }
  ];

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-3), commands[currentIndex]]);
      currentIndex = (currentIndex + 1) % commands.length;
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="devops" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold outfit-font tracking-tight text-white mb-4"
        >
          DevOps & Infrastructure
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: "100px" }}
          viewport={{ once: true }}
          className="h-1 bg-primary mx-auto rounded-full"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        >
          <div className="bg-[#1a1a1a] px-4 py-3 flex items-center gap-2 border-b border-white/5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <div className="flex-1 text-center text-xs text-gray-500 font-mono tracking-widest flex items-center justify-center gap-2">
              <Terminal size={14} /> root@architect-env
            </div>
          </div>
          <div className="p-6 font-mono text-sm md:text-base text-gray-300 flex-1 relative min-h-[300px]">
            {logs.map((log, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4"
              >
                <div className="flex items-center text-primary mb-1">
                  <span className="text-green-400 mr-2">➜</span> ~/deployments
                  <span className="text-gray-500 mx-2">$</span> {log.cmd}
                </div>
                <pre className="text-gray-400 whitespace-pre-wrap">{log.output}</pre>
              </motion.div>
            ))}
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-2 h-5 bg-white inline-block align-middle ml-1 mt-2"
            />
          </div>
        </motion.div>

        {/* Dashboard Panels */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-4"
        >
          {/* Cloud Panel */}
          <div className="col-span-2 glass p-6 group hover:border-blue-500/50 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Cloud className="text-blue-400" /> Cloud Services
              </h3>
              <Activity className="text-green-500" size={18} />
            </div>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded border border-blue-500/20">AWS EC2</span>
              <span className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded border border-blue-500/20">AWS Lambda</span>
              <span className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded border border-blue-500/20">AWS RDS</span>
              <span className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded border border-blue-500/20">AWS S3</span>
              <span className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded border border-blue-500/20">AWS SQS</span>
              <span className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded border border-blue-500/20">DigitalOcean</span>
              <span className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded border border-blue-500/20">Firebase</span>
              <span className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded border border-blue-500/20">Cloudinary</span>
            </div>
          </div>

          {/* Infrastructure Panel */}
          <div className="glass p-6 group hover:border-purple-500/50 transition-colors">
            <Server className="text-purple-400 mb-3" />
            <h3 className="font-bold text-white mb-2">Servers & Containers</h3>
            <p className="text-gray-400 text-sm mb-3">Orchestration & Deployments</p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-purple-500/10 text-purple-300 px-2 py-1 rounded">Docker</span>
              <span className="bg-purple-500/10 text-purple-300 px-2 py-1 rounded">Nginx</span>
            </div>
          </div>

          {/* CI/CD Panel */}
          <div className="glass p-6 group hover:border-green-500/50 transition-colors">
            <GitBranch className="text-green-400 mb-3" />
            <h3 className="font-bold text-white mb-2">CI/CD Pipelines</h3>
            <p className="text-gray-400 text-sm mb-3">Automated testing & rollout</p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-green-500/10 text-green-300 px-2 py-1 rounded">GitHub Actions</span>
              {/* <span className="bg-green-500/10 text-green-300 px-2 py-1 rounded">Jenkins</span> */}
            </div>
          </div>

          {/* Foundations Panel */}
          <div className="col-span-2 glass p-6 border-t-[3px] border-orange-500 bg-gradient-to-t from-orange-500/5 to-transparent">
            <div className="flex items-center gap-3 mb-2">
              <Cpu className="text-orange-400" size={20} />
              <h3 className="font-bold text-white">Foundational Roots</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">Familiar with basic concepts of the following core languages and database tools.</p>
            <div className="flex justify-between items-center text-gray-500 text-sm font-mono px-4">
              <span>C</span>
              <span>•</span>
              <span>Java</span>
              <span>•</span>
              <span>Python</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Database size={12} /> MySQL</span>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
