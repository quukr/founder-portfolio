'use client';

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

function Counter({ target, duration = 2 }: { target: number, duration?: number }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime: number | null = null;
        let animationFrame: number;

        const updateCounter = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / (duration * 1000), 1);

            // Easing function (easeOutExpo)
            const easeProgress = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);

            setCount(Math.floor(easeProgress * target));

            if (percentage < 1) {
                animationFrame = requestAnimationFrame(updateCounter);
            }
        };

        animationFrame = requestAnimationFrame(updateCounter);

        return () => cancelAnimationFrame(animationFrame);
    }, [target, duration]);

    return <span>{count}</span>;
}

const stats = [
    { value: 500, suffix: '+', label: 'Daily Active Users Served' },
    { value: 5, suffix: '+', label: 'Production Applications' },
    { value: 10, suffix: '+', label: 'Technologies Used' },
    { value: 4, suffix: '+', label: 'End-to-End SaaS Built' }
];

export function Stats() {
    return (
        <section className="py-20 border-y border-white/5 bg-surface/30">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/5">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="flex flex-col items-center text-center px-4"
                        >
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-mono flex items-center">
                                <Counter target={stat.value} />
                                <span className="text-primary ml-1">{stat.suffix}</span>
                            </div>
                            <p className="text-sm font-medium text-muted uppercase tracking-wider">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}