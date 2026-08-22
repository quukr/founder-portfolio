'use client';

import { motion } from 'motion/react';
import { Calendar, ChevronRight } from 'lucide-react';

const experiences = [
    {
        title: 'Founder & Backend / Full Stack Engineer',
        company: 'Quukr',
        date: '2026 - Present',
        description: 'Leading the technical architecture and development of a transparent financial record management platform for organizations.',
        achievements: [
            'Architected a scalable multi-tenant SaaS infrastructure from scratch.',
            'Designed and implemented robust REST APIs for core platform features.',
            'Built a secure authentication system with role-based access control.',
            'Developed a high-performance financial ledger engine ensuring data consistency.',
            'Integrated Redis caching to improve API response times by 40%.',
            'Implemented an automated subscription billing system.',
            'Established CI/CD pipelines for deployment automation.'
        ]
    },
    {
        // TODO: replace with your actual date range for Paxx
        title: 'Full Stack Engineer',
        company: 'Paxx',
        date: 'Undergraduate',
        description: 'Part of a 7+ person team building and scaling an ecommerce platform that grew to over 1,000 daily active users.',
        achievements: [
            'Contributed to scaling the platform to over 1,000 daily active users as part of a 7+ person team.',
            'Worked within a team on aggressive growth and marketing execution, and shared in product planning and decisions.',
            'Handled a live production incident. An authentication bug affecting 300+ daily active users and resolved it in real time.',
            'Built core auth flows (httpOnly cookies, Zustand, Next.js middleware), listing detail modals, infinite scroll, and profile/storefront pages.',
            'Integrated OneSignal push notifications and resolved TypeScript errors across the codebase.'
        ]
    }
];

export function Experience() {
    return (
        <section id="experience" className="py-24 bg-surface/30 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Experience</h2>
                    <div className="w-20 h-1 bg-primary rounded-full"></div>
                </motion.div>

                <div className="relative border-l border-white/10 ml-4 md:ml-6 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline dot */}
                            <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background"></div>

                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                                    <p className="text-lg text-primary font-medium">{exp.company}</p>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted bg-white/5 px-3 py-1.5 rounded-full border border-white/5 w-fit">
                                    <Calendar size={14} />
                                    <span>{exp.date}</span>
                                </div>
                            </div>

                            <p className="text-muted mb-6 leading-relaxed">
                                {exp.description}
                            </p>

                            <div className="bg-card border border-white/5 rounded-2xl p-6">
                                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Key Achievements</h4>
                                <ul className="space-y-3">
                                    {exp.achievements.map((achievement, i) => (
                                        <li key={i} className="flex items-start gap-3 text-muted">
                                            <ChevronRight size={18} className="text-accent shrink-0 mt-0.5" />
                                            <span>{achievement}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}