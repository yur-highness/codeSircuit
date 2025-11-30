import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';


const stats = [
    { label: "Active Developers", value: "50K+" },
    { label: "Problems Solved", value: "1.2M+" },
    { label: "Daily Submissions", value: "150K" },
    { label: "Companies Hiring", value: "200+" }
];

export const Stats: React.FC = () => {
    const containerRef = useRef(null);
    const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(itemsRef.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="border-y border-white/5 bg-white/[0.02]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, i) => (
                        <div 
                            key={i} 
                            ref={(el: HTMLDivElement | null) => {
  if (el) {
    itemsRef.current[i] = el;
  }
}}
                            className="space-y-2"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-white tracking-tight">{stat.value}</div>
                            <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};