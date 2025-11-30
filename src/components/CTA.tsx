import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';


export const CTA: React.FC = () => {
  const containerRef = useRef(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        // Animate the children of the content container
        const children = contentRef.current?.children;
        
        if (children) {
            gsap.from(children, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            });
        }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative py-24 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-brand-900/20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-600/20 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div ref={contentRef} className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
          Ready to Ace Your Next Interview?
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Join thousands of developers leveling up their skills daily. Start solving problems for free today.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-gray-900 font-bold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
            Get Started Free
            <ArrowRight size={20} />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-gray-800 border border-gray-700 text-white font-semibold text-lg hover:bg-gray-700 transition-colors">
            View Pricing
          </button>
        </div>
        
        <p className="mt-8 text-sm text-gray-500">
          No credit card required. Free tier available forever.
        </p>
      </div>
    </section>
  );
};