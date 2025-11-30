import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';


const companies = [
  "Google", "Meta", "Amazon", "Netflix", "Microsoft", "Apple", "Uber", "Airbnb", "Stripe", "Palantir", "Databricks"
];

const companies2 = [
  "ByteDance", "Spotify", "Shopify", "Twitter", "LinkedIn", "Salesforce", "Oracle", "Adobe", "Intel", "Nvidia", "Coinbase"
];

export const TrustedBy: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animation for the whole section
      gsap.from(sectionRef.current, {
        scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power2.out"
      });

      // Row 1: Scroll Left
      // We need to duplicate the content in the render to ensure we have enough width to scroll.
      // Logic: Move from 0 to -50%. The container holds 2 copies of the list.
      gsap.to(row1Ref.current, {
        xPercent: -50,
        repeat: -1,
        duration: 40,
        ease: "linear",
      });

      // Row 2: Scroll Right
      // Start at -50% (showing the second half) and move to 0.
      gsap.set(row2Ref.current, { xPercent: -50 });
      gsap.to(row2Ref.current, {
        xPercent: 0,
        repeat: -1,
        duration: 40,
        ease: "linear",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-gray-950 border-b border-white/5 overflow-hidden select-none relative z-10">
      <div className="text-center mb-10">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">
          Trusted by engineers at world-class companies
        </p>
      </div>

      <div className="relative w-full max-w-[100vw] overflow-hidden">
        {/* Gradients to fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-gray-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-gray-950 to-transparent z-10 pointer-events-none" />

        {/* Row 1 */}
        <div className="flex mb-8 w-max" ref={row1Ref}>
          {/* Duplicate list twice for seamless -50% loop */}
          {[...companies, ...companies].map((company, i) => (
            <div key={i} className="flex items-center justify-center px-8 md:px-16 min-w-max">
              <span className="text-xl md:text-2xl font-bold text-gray-700 whitespace-nowrap hover:text-white transition-colors duration-300 cursor-default">
                {company}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex w-max" ref={row2Ref}>
           {/* Duplicate list twice */}
          {[...companies2, ...companies2].map((company, i) => (
            <div key={i} className="flex items-center justify-center px-8 md:px-16 min-w-max">
              <span className="text-xl md:text-2xl font-bold text-gray-700 whitespace-nowrap hover:text-white transition-colors duration-300 cursor-default">
                {company}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};