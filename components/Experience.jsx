'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Building2, TrendingDown, Network, MessageSquare, CreditCard } from 'lucide-react';

export const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const experiences = [
    {
      role: 'Lead Full Stack Developer',
      company: 'AskEva',
      period: 'Jan 2022 - Present',
      icon: <Building2 className="text-primary" size={24} />,
      highlights: [
        {
          title: "Infrastructure Optimization",
          desc: "Architected scalable backends and slashed server costs by 25% through optimized resource allocation and efficient caching strategies.",
          icon: <TrendingDown size={18} className="text-green-400" />
        },
        {
          title: "Payment Gateways",
          desc: "Integrated robust financial flows using Razorpay, Stripe, and PayU, maintaining 99.9% uptime for transaction processing.",
          icon: <CreditCard size={18} className="text-blue-400" />
        },
        {
          title: "Third-Party Service Integration",
          desc: "Implemented complex systems including ZEGOCLOUD for video communication and WebEngage for multi-channel user retention analytics.",
          icon: <Network size={18} className="text-purple-400" />
        },
        {
          title: "Enterprise WhatsApp APIs",
          desc: "Engineered high-throughput messaging services executing automated workflows via Aisensy and official Meta WhatsApp Cloud APIs.",
          icon: <MessageSquare size={18} className="text-green-500" />
        }
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto relative" ref={containerRef}>
      <div className="mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.8 }}
          className="text-4xl md:text-5xl font-bold outfit-font tracking-tight text-white mb-4"
        >
          Career Timeline
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: "100px" }}
          viewport={{ once: false, amount: 0.8 }}
          className="h-1 bg-primary rounded-full"
        />
      </div>

      <div className="relative">
        {/* Animated timeline vertical line */}
        <div className="absolute left-6 md:left-[50%] top-0 bottom-0 w-px bg-white/10" />
        <motion.div 
          style={{ height: lineHeight }} 
          className="absolute left-6 md:left-[50%] top-0 w-[2px] bg-gradient-to-b from-primary via-blue-400 to-transparent shadow-[0_0_10px_rgba(59,130,246,0.8)]" 
        />

        {experiences.map((exp, index) => (
          <div key={index} className="relative flex flex-col md:flex-row items-start justify-between mb-20 w-full group">
            {/* Timeline Node */}
            <div className="absolute left-6 md:left-[50%] -translate-x-[50%] flex items-center justify-center w-12 h-12 rounded-full bg-black border-2 border-primary z-10 text-primary shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-transform duration-300 group-hover:scale-110">
              {exp.icon}
            </div>

            {/* Left side (Date & Company) */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2, margin: "0px" }}
              className="md:w-[45%] pl-20 md:pl-0 md:pr-12 text-left md:text-right mt-2 md:mt-0"
            >
              <h3 className="text-3xl font-bold outfit-font text-white">{exp.role}</h3>
              <h4 className="text-xl text-primary font-medium mt-1">{exp.company}</h4>
              <p className="text-gray-400 mt-2 font-mono text-sm">{exp.period}</p>
            </motion.div>

            {/* Right side (Highlights) */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2, margin: "0px" }}
              className="md:w-[45%] pl-20 md:pl-12 mt-8 md:mt-0"
            >
              <div className="glass p-6 md:p-8 relative overflow-hidden group/card hover:border-primary/40 transition-colors">
                <div className="space-y-6 relative z-10">
                  {exp.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="mt-1 p-2 rounded bg-white/5 border border-white/10 shrink-0">
                        {highlight.icon}
                      </div>
                      <div>
                        <h5 className="text-white font-semibold mb-1 tracking-wide">{highlight.title}</h5>
                        <p className="text-gray-400 text-sm leading-relaxed">{highlight.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {/* subtle glow */}
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none group-hover/card:bg-primary/20 transition-colors" />
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};
