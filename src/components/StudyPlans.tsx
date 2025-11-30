import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

import { BookOpen, Layers, Target, Brain, Flame, Star } from 'lucide-react';

const plans = [
  {
    icon: <Flame className="w-6 h-6 text-orange-500" />,
    title: "LeetCode 75",
    desc: "The 75 most frequently asked questions for coding interviews.",
    color: "group-hover:text-orange-400",
    bg: "group-hover:bg-orange-500/10",
    progress: 68,
    progressColor: "bg-orange-500"
  },
  {
    icon: <Target className="w-6 h-6 text-blue-500" />,
    title: "Top Interview 150",
    desc: "Comprehensive list of problems to clear FAANG interviews.",
    color: "group-hover:text-blue-400",
    bg: "group-hover:bg-blue-500/10",
    progress: 42,
    progressColor: "bg-blue-500"
  },
  {
    icon: <Brain className="w-6 h-6 text-purple-500" />,
    title: "Dynamic Programming",
    desc: "Master the most feared topic with our step-by-step pattern guide.",
    color: "group-hover:text-purple-400",
    bg: "group-hover:bg-purple-500/10",
    progress: 24,
    progressColor: "bg-purple-500"
  },
  {
    icon: <Layers className="w-6 h-6 text-green-500" />,
    title: "System Design",
    desc: "Scalability, distributed systems, and real-world architecture.",
    color: "group-hover:text-green-400",
    bg: "group-hover:bg-green-500/10",
    progress: 89,
    progressColor: "bg-green-500"
  },
  {
    icon: <Star className="w-6 h-6 text-yellow-500" />,
    title: "SQL 50",
    desc: "Essential database queries every backend engineer must know.",
    color: "group-hover:text-yellow-400",
    bg: "group-hover:bg-yellow-500/10",
    progress: 56,
    progressColor: "bg-yellow-500"
  },
  {
    icon: <BookOpen className="w-6 h-6 text-pink-500" />,
    title: "Intro to Algorithms",
    desc: "Beginner friendly course for those just starting their journey.",
    color: "group-hover:text-pink-400",
    bg: "group-hover:bg-pink-500/10",
    progress: 15,
    progressColor: "bg-pink-500"
  }
];

export const StudyPlans: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const validCards = cardsRef.current.filter(Boolean);
      const validBars = progressRef.current.filter(Boolean);

      // Card Entrance - Reverted to fromTo with 'play none none none'
      gsap.fromTo(validCards, 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );

      // Progress Bar Fill
      validBars.forEach((bar, i) => {
         gsap.fromTo(bar, 
            { width: "0%" },
            { 
                width: `${plans[i].progress}%`, 
                duration: 1.5, 
                ease: "power2.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );
      });
      
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-gray-900 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Curated <span className="text-brand-400">Study Plans</span></h2>
                <p className="text-gray-400 text-lg">
                    Don't know where to start? Follow our structured roadmaps designed to take you from beginner to expert efficiently.
                </p>
            </div>
            <a href="#" className="text-white font-medium border-b border-brand-500 pb-1 hover:text-brand-400 transition-colors">
                View all plans &rarr;
            </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={i}
              ref={(el: HTMLDivElement | null) => {
  if (el) {
    cardsRef.current[i] = el;
  }
}}
              className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 hover:from-brand-500/50 hover:to-purple-500/50 transition-all duration-500 opacity-0" // Added initial opacity-0 class to prevent FOUC
            >
              <div className="relative h-full bg-gray-950 rounded-xl p-6 border border-white/5 transition-all duration-300 group-hover:border-transparent flex flex-col">
                  <div className={`w-12 h-12 rounded-lg bg-gray-900 flex items-center justify-center mb-4 transition-colors ${plan.bg}`}>
                      {plan.icon}
                  </div>
                  
                  <h3 className={`text-xl font-bold text-white mb-2 transition-colors ${plan.color}`}>
                      {plan.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                      {plan.desc}
                  </p>

                  <div className="mt-auto">
                    <div className="flex justify-between text-xs font-mono text-gray-500 mb-2">
                        <span>Progress</span>
                        <span className={plan.progress > 0 ? "text-white" : ""}>{plan.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                           ref={(el: HTMLDivElement | null) => {
  if (el) {
    progressRef.current[i] = el;
  }
}}
                            className={`h-full ${plan.progressColor} group-hover:brightness-125 group-hover:scale-x-105 origin-left transition-all duration-300`} 
                            style={{ width: "0%" }}
                        />
                    </div>
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};