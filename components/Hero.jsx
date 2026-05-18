'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

export const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for the magnetic effect
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15, mass: 0.1 });

  // Map mouse position to slight rotation and translation
  const rotateX = useTransform(springY, [-500, 500], [5, -5]);
  const rotateY = useTransform(springX, [-500, 500], [-5, 5]);
  const translateX = useTransform(springX, [-500, 500], [-20, 20]);
  const translateY = useTransform(springY, [-500, 500], [-20, 20]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX - innerWidth / 2;
      const y = e.clientY - innerHeight / 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-30 pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ perspective: 1000 }}
      >
        <motion.div
          style={{ rotateX, rotateY, x: translateX, y: translateY }}
          className="flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-surface border border-border px-4 py-2 rounded-full mb-6 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-gray-300 font-medium tracking-wide outfit-font uppercase">MERN Stack Developer</span>
          </motion.div>


          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold outfit-font tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 pb-2"
          >
            ANANTHU AP
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-2xl md:text-4xl text-gray-400 font-light mt-4"
          >
            Architecting Scale. Delivering Polish.
          </motion.h2>
        </motion.div>

        <motion.div variants={itemVariants} className="max-w-3xl glass p-8 mt-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
            Spearheaded technical architecture for teams of 7+, building robust bulk marketing systems pushing <strong className="text-white">100,000+</strong> concurrent events safely.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {['Mongoose', 'Socket.IO', 'Redis', 'RabbitMQ'].map((tech) => (
              <span key={tech} className="px-4 py-1.5 bg-black/40 border border-primary/30 rounded-lg text-primary text-sm font-semibold tracking-wide">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-center space-x-6 mt-12">
          <button
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('projects');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
                // Optional: flash or highlight animation
                el.style.animation = 'none';
                setTimeout(() => el.style.animation = 'pulse 1s', 10);
              }
            }}
            className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors transform hover:scale-105 active:scale-95 duration-200 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
          >
            Explore Architecture
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('experience');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
                el.style.animation = 'none';
                setTimeout(() => el.style.animation = 'pulse 1s', 10);
              }
            }}
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-colors transform hover:scale-105 active:scale-95 duration-200"
          >
            View Journey
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};
