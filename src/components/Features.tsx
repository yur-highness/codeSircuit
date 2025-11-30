import React, { useLayoutEffect, useRef } from 'react';
import { Shield, Zap, Box, BarChart3,  Code,  Trophy } from 'lucide-react';
import gsap from 'gsap';


const features = [
  {
    icon: <Box className="w-6 h-6 text-blue-400" />,
    title: "Isolated Environments",
    description: "Every submission runs in a secure, isolated Docker container ensuring safety and consistency."
  },
  {
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
    title: "Real-time Execution",
    description: "Lightning fast execution engine providing immediate feedback on your code logic."
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-green-400" />,
    title: "Deep Analytics",
    description: "Analyze your time and space complexity with detailed charts and percentile rankings."
  },
  {
    icon: <Code className="w-6 h-6 text-purple-400" />,
    title: "Multi-Language Support",
    description: "First-class support for Python, Java, C++, JavaScript, Go, and Rust with latest versions."
  },
  {
    icon: <Trophy className="w-6 h-6 text-amber-500" />,
    title: "Global Leaderboards",
    description: "Compete with developers worldwide in weekly contests and climb the global ranking."
  },
  {
    icon: <Shield className="w-6 h-6 text-red-400" />,
    title: "Battle-Tested Judge",
    description: "Robust test cases covering edge cases to ensure your solution is truly correct."
  }
];

export const Features: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean);

      gsap.from(cards, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%", // Reveals when top of section hits bottom 10% of viewport
          toggleActions: "play none none reverse" // Reverts to original behavior
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-gray-900/50 border-y border-white/5 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
            Built for <span className="text-brand-400">Performance</span> & <span className="text-brand-400">Scale</span>
          </h2>
          <p className="text-lg text-gray-400">
            Everything you need to practice, compete, and improve your algorithmic skills in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            // Outer div handles GSAP Entrance
            <div
              key={index}
              ref={(el) => { if (el) cardsRef.current[index] = el }}
            >
              {/* Inner div handles CSS Hover - separating them prevents conflicts */}
              <div className="group h-full p-8 rounded-2xl bg-gray-950 border border-white/5 hover:border-brand-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-500/10 hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center p-3 rounded-lg bg-gray-900 border border-white/10 mb-6 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};