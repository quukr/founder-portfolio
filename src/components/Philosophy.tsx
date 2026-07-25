'use client';

import { motion } from 'motion/react';
import { ShieldCheck, Network, Rocket } from 'lucide-react';

const philosophies = [
  {
    icon: ShieldCheck,
    title: 'Build for Reliability',
    description: 'I prioritize maintainable architectures over quick hacks.',
    color: 'text-primary',
    bg: 'bg-primary/10'
  },
  {
    icon: Network,
    title: 'Think in Systems',
    description: 'I design software that scales with users and complexity.',
    color: 'text-accent',
    bg: 'bg-accent/10'
  },
  {
    icon: Rocket,
    title: 'Ship Continuously',
    description: 'I believe consistent shipping beats perfect planning.',
    color: 'text-green-400',
    bg: 'bg-green-400/10'
  }
];

export function Philosophy() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Engineering Philosophy</h2>
          <p className="text-muted max-w-2xl mx-auto">
            Principles that guide my approach to building software.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {philosophies.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border border-white/5 rounded-3xl p-8 flex flex-col items-center text-center hover:border-white/10 transition-colors"
            >
              <div className={`w-16 h-16 rounded-2xl ${item.bg} flex items-center justify-center mb-6`}>
                <item.icon size={32} className={item.color} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">"{item.title}"</h3>
              <p className="text-muted leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
