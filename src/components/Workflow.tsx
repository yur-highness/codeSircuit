import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

import { Search, Code2, Trophy } from 'lucide-react';

export const Workflow: React.FC = () => {
  const containerRef = useRef(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(stepsRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: "power2.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    {
      icon: <Search className="w-8 h-8 text-brand-400" />,
      title: "1. Pick a Challenge",
      desc: "Filter by difficulty, topic, or company. From dynamic programming to graph theory, find the perfect problem."
    },
    {
      icon: <Code2 className="w-8 h-8 text-purple-400" />,
      title: "2. Write & Test",
      desc: "Use our premium in-browser IDE with Monaco editor, syntax highlighting, and instant test-case validation."
    },
    {
      icon: <Trophy className="w-8 h-8 text-yellow-400" />,
      title: "3. Climb the Ranks",
      desc: "Submit your solution. Compare time & space complexity with others. Earn badges and rise on the global leaderboard."
    }
  ];

  return (
    <section ref={containerRef} className="py-24 bg-gray-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-400">Three simple steps to master algorithms.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-brand-900 via-brand-500 to-brand-900 opacity-30"></div>

            {steps.map((step, i) => (
                <div 
                    key={i} 
                    ref={(el: HTMLDivElement | null) => {
  if (el) {
    stepsRef.current[i] = el;
  }
}}
                    className="relative flex flex-col items-center text-center z-10"
                >
                    <div className="w-24 h-24 rounded-full bg-gray-900 border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.1)] group hover:scale-110 transition-transform duration-300 hover:border-brand-500/50">
                        {step.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed max-w-xs">{step.desc}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};