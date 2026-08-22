'use client';

import { motion } from 'motion/react';
import { MapPin, Briefcase, GraduationCap, Globe, Users } from 'lucide-react';

export function About() {
    return (
        <section id="about" className="py-24 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-primary rounded-full"></div>
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="lg:col-span-3 prose prose-invert prose-lg max-w-none text-muted"
                    >
                        <p className="text-xl text-text font-medium leading-relaxed mb-6">
                            I'm an engineer who builds products, not just someone who writes code or follows tutorials.
                        </p>
                        <p>
                            My journey started in <strong>Biomedical Engineering</strong>, where I developed a deep appreciation for complex systems and problem-solving. That analytical mindset naturally transitioned into software engineering, where I found my true passion: architecting robust backend systems from the ground up.
                        </p>
                        <p>
                            I don't just build in isolation. As an undergraduate I ran <strong>Paxx</strong>, an ecommerce platform that scaled to over 300+ daily active users, working as part of a 7+ person team through aggressive growth. I've handled a live production incident on that platform. An authentication bug affecting all of those users and fixed it in real time. That's where I learned what it actually means to build something people depend on, not just something that works in development.
                        </p>
                        <p>
                            I also build because I see real problems. <strong>Quukr</strong> exists because my HOD kept complaining about student union handovers with no proper financial records and mismanaged funds. So I built a transparent financial ledger platform to fix that. My final-year project, a maternal and child healthcare system, came directly out of my biomedical engineering background and the reasons that gave me to build something that actually helps.
                        </p>
                        <p>
                            Currently, I'm the Founder and Lead Engineer at Quukr. When I'm not writing code, I'm usually exploring new backend patterns or thinking about how to optimize database queries.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        <div className="bg-card border border-white/5 rounded-2xl p-6">
                            <h3 className="text-lg font-semibold mb-6 text-white">Quick Facts</h3>

                            <ul className="space-y-4">
                                <li className="flex items-center gap-4 text-muted">
                                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-white/5 text-primary">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">Location</p>
                                        <p className="text-sm">Nigeria</p>
                                    </div>
                                </li>

                                <li className="flex items-center gap-4 text-muted">
                                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-white/5 text-accent">
                                        <GraduationCap size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">Background</p>
                                        <p className="text-sm">Biomedical Engineering</p>
                                    </div>
                                </li>

                                <li className="flex items-center gap-4 text-muted">
                                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-white/5 text-primary">
                                        <Briefcase size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">Current Role</p>
                                        <p className="text-sm">Founder at Quukr</p>
                                    </div>
                                </li>

                                <li className="flex items-center gap-4 text-muted">
                                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-white/5 text-yellow-400">
                                        <Users size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">Team Experience</p>
                                        <p className="text-sm">Scaled Paxx with a 7+ person team</p>
                                    </div>
                                </li>

                                <li className="flex items-center gap-4 text-muted">
                                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-white/5 text-green-400">
                                        <Globe size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">Availability</p>
                                        <p className="text-sm">Open to Remote Opportunities</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}