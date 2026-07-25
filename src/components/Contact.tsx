'use client';

import { motion } from 'motion/react';
import { Mail, FileText, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card border border-white/5 rounded-3xl p-10 md:p-16 relative overflow-hidden"
        >
          {/* Abstract glow */}
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
          <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Great</span>
            </h2>
            <p className="text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
              Interested in collaborating, hiring, or discussing a project? I'd love to hear from you.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="mailto:itiriemmanuel2@gmail.com" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-text text-background font-medium hover:bg-white/90 transition-all"
              >
                <Mail size={18} />
                Send an Email
              </a>
              <a 
                href="https://www.linkedin.com/in/aionx-dev-8106a8366/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface border border-white/10 hover:border-white/20 hover:bg-white/5 text-text font-medium transition-all"
              >
                <FaLinkedin size={18} className="text-[#0A66C2]" />
                LinkedIn
                <ArrowUpRight size={14} className="text-muted" />
              </a>
              <a 
                href="https://github.com/quukr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface border border-white/10 hover:border-white/20 hover:bg-white/5 text-text font-medium transition-all"
              >
                <FaGithub size={18} />
                GitHub
                <ArrowUpRight size={14} className="text-muted" />
              </a>
              <a href="/resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface border border-white/10 hover:border-white/20 hover:bg-white/5 text-text font-medium transition-all"
              >
                <FileText size={18} className="text-accent" />
                Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
