'use client';

import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';


const projects = [
    {
        title: 'Paxx',
        description: 'Ecommerce platform run as part of a 7+ person team through an undergraduate operational period. Scaled to over 300+ daily active users through aggressive marketing and growth execution.',
        link: 'https://www.paxx.com.ng',
        github: null,
        highlights: [
            '300+ daily active users at peak',
            '7+ person team',
            'Handled live production incidents',
            'Aggressive growth & marketing execution',
            'Shared product planning & decisions'
        ],
        tech: ['Next.js', 'node.js', 'mongodb', 'OneSignal'],
        featured: true
    },
    {
        title: 'Quukr',
        description: 'A transparent financial record management platform for organizations, built after my HOD kept flagging student union handovers with no proper financial records and mismanaged funds.',
        link: 'https://www.quukr.com/',
        github: null,
        highlights: [
            'Multi-tenant architecture',
            'Financial ledger',
            'Authentication',
            'Reporting',
            'Subscription billing'
        ],
        tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis'],
        featured: false
    },
    {
        title: 'ner360',
        description: 'SMS communication platform helping organizations automate notifications, reminders, and bulk messaging with robust delivery tracking.',
        link: 'https://www.ner360.xyz/',
        github: null,
        highlights: [
            'SMS scheduling',
            'Contact management',
            'Delivery tracking',
            'Subscription plans'
        ],
        tech: ['Node.js', 'Express', 'MongoDB', 'React'],
        featured: false
    },
    {
        title: 'MamaAlert',
        description: 'Final-year engineering project born from my biomedical engineering background. A maternal and child healthcare communication and patient management system with automated SMS reminders for appointments and immunizations.',
        link: 'https://fyp-frontend-ten-green.vercel.app',
        github: null,
        highlights: [
            'Patient management',
            'Automated SMS reminders',
            'Healthcare provider dashboard',
            'Appointment scheduling'
        ],
        tech: ['React', 'Node.js', 'Express', 'MongoDB'],
        featured: false
    }
];

export function Projects() {
    return (
        <section id="projects" className="py-24 md:py-32 bg-surface/30 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Featured Projects</h2>
                        <div className="w-20 h-1 bg-primary rounded-full"></div>
                    </div>
                    <p className="text-muted max-w-md">
                        A selection of production-ready applications I've built, focusing on scalable architecture and solving real problems.
                    </p>
                </motion.div>

                <div className="grid gap-8 lg:gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`group flex flex-col ${project.featured ? 'lg:flex-row' : 'lg:flex-row-reverse'} bg-card border border-white/5 rounded-3xl overflow-hidden hover:border-white/10 transition-colors`}
                        >
                            {/* Project Abstract Visual */}
                            <div className="lg:w-1/2 p-8 md:p-12 bg-surface/50 flex flex-col justify-center items-center relative overflow-hidden border-b lg:border-b-0 lg:border-r border-white/5">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />

                                {/* Decorative abstract elements based on project theme */}
                                <div className="relative w-full aspect-[4/3] rounded-2xl border border-white/10 bg-card/80 backdrop-blur-sm shadow-2xl flex flex-col overflow-hidden">
                                    <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2 bg-surface">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                                        <div className="ml-4 h-4 w-1/3 bg-white/5 rounded-sm" />
                                    </div>
                                    <div className="flex-1 p-6 flex flex-col gap-4">
                                        <div className="flex justify-between items-center">
                                            <div className="h-6 w-1/4 bg-white/10 rounded" />
                                            <div className="h-8 w-8 rounded-full bg-primary/20" />
                                        </div>
                                        <div className="grid grid-cols-3 gap-4">
                                            <div className="h-24 bg-white/5 rounded-lg border border-white/5" />
                                            <div className="h-24 bg-white/5 rounded-lg border border-white/5 col-span-2" />
                                        </div>
                                        <div className="h-32 bg-white/5 rounded-lg border border-white/5 mt-auto" />
                                    </div>
                                </div>
                            </div>

                            {/* Project Info */}
                            <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-muted text-lg mb-8 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="mb-8">
                                    <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Key Highlights</h4>
                                    <ul className="grid sm:grid-cols-2 gap-3">
                                        {project.highlights.map((highlight, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-muted">
                                                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-6 mt-auto pt-6 border-t border-white/5">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map(t => (
                                            <span key={t} className="px-2.5 py-1 text-xs font-medium bg-surface text-muted rounded-md border border-white/5">
                        {t}
                      </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-3">
                                        {project.github && (
                                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 text-muted hover:text-white bg-surface hover:bg-white/10 rounded-full border border-white/5 transition-all">
                                                <FaGithub size={20} />
                                            </a>
                                        )}
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-text text-background rounded-full hover:bg-white/90 transition-all">
                                                Visit Site <ExternalLink size={16} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}