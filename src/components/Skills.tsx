'use client';

import { motion } from 'motion/react';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL']
  },
  {
    title: 'Backend & APIs',
    skills: ['FastAPI', 'Node.js', 'Express', 'REST APIs', 'JWT', 'Redis', 'BullMQ', 'Socket.IO']
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL']
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS']
  },
  {
    title: 'Cloud & DevOps',
    skills: ['Docker', 'AWS', 'GCP', 'Railway', 'Cloudflare', 'GitHub Actions']
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-accent rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors group"
            >
              <h3 className="text-lg font-semibold text-white mb-6 group-hover:text-primary transition-colors">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1.5 text-sm font-medium bg-surface text-muted rounded-lg border border-white/5 hover:border-white/10 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
