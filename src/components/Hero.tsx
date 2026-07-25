'use client';

import { motion } from 'motion/react';
import { ArrowRight, Download, Code2, Server, Database, Container, Cloud } from 'lucide-react';

const techStack = [
  { name: 'FastAPI', icon: Server },
  { name: 'Next.js', icon: Code2 },
  { name: 'PostgreSQL', icon: Database },
  { name: 'Docker', icon: Container },
  { name: 'AWS', icon: Cloud },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] -z-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start gap-6"
        >
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
            Backend Engineer Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Reliable Software</span> That Solves Real Problems
          </h1>
          
          <p className="text-lg md:text-xl text-muted leading-relaxed max-w-xl">
            I'm Emmanuel Gideon Itiri, a software engineer from Nigeria who enjoys designing scalable backend systems, building SaaS products, and turning ideas into production-ready software.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-text text-background font-medium hover:bg-white/90 transition-all group">
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a  href="/resume.pdf" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-text font-medium transition-all group">
              <Download size={18} />
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative lg:ml-auto w-full max-w-md aspect-square rounded-3xl border border-white/10 bg-surface/50 backdrop-blur-sm overflow-hidden flex items-center justify-center group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 group-hover:opacity-70 transition-opacity duration-700" />
          
          <div className="relative z-10 w-3/4 h-3/4 flex flex-col gap-4">
            <div className="h-8 w-full bg-card rounded-t-lg border border-white/5 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex-1 bg-card rounded-b-lg border border-white/5 border-t-0 p-6 font-mono text-sm text-muted overflow-hidden">
              <p><span className="text-primary">const</span> <span className="text-accent">engineer</span> = {'{'}</p>
              <p className="ml-4">name: <span className="text-green-400">'Emmanuel Itiri'</span>,</p>
              <p className="ml-4">role: <span className="text-green-400">'Backend & Full Stack'</span>,</p>
              <p className="ml-4">focus: [<span className="text-green-400">'Scalability'</span>, <span className="text-green-400">'SaaS'</span>],</p>
              <p className="ml-4">build: <span className="text-primary">async</span> () ={'>'} {'{'}</p>
              <p className="ml-8">await <span className="text-accent">shipReliableSoftware</span>();</p>
              <p className="ml-4">{'}'}</p>
              <p>{'};'}</p>
              <p className="mt-4 animate-pulse">_</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Trust Strip */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="mt-24 md:mt-32 border-y border-white/5 bg-surface/30 backdrop-blur-md py-6"
      >
        <div className="max-w-7xl mx-auto px-6 overflow-hidden flex whitespace-nowrap">
          <div className="flex gap-12 items-center animate-[scroll_40s_linear_infinite]">
            {[...techStack, ...techStack, ...techStack].map((tech, i) => (
              <div key={i} className="flex items-center gap-2 text-muted">
                <tech.icon size={20} />
                <span className="font-medium text-sm tracking-wide">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
