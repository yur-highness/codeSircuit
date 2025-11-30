import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Terminal, Cpu, Globe } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const comp = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const btnRef = useRef(null);
  const statRef = useRef(null);
  const visualRef = useRef(null);
  
  // Background parallax refs
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Initial Entrance Animation
      // Removed skewY on title to prevent clipping issues on some displays
      tl.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })
      .from(subRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.8")
      .from(btnRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.6")
      .from(statRef.current, {
        opacity: 0,
        duration: 1,
        ease: "power2.out"
      }, "-=0.4")
      .from(visualRef.current, {
        x: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      }, "-=1.0");

      // Scroll Parallax for Background Blobs
      gsap.to(blob1Ref.current, {
        y: 100,
        scrollTrigger: {
          trigger: comp.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(blob2Ref.current, {
        y: -150,
        scrollTrigger: {
          trigger: comp.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Mouse Parallax for 3D Card
      // Using window event listener for smoother tracking across the section
      const handleMouseMove = (e: MouseEvent) => {
          if (!visualRef.current) return;
          const { clientX, clientY } = e;
          const { innerWidth, innerHeight } = window;
          
          const xPos = (clientX / innerWidth - 0.5) * 15;
          const yPos = (clientY / innerHeight - 0.5) * 15;
  
          gsap.to(visualRef.current, {
            rotationY: 10 + xPos,
            rotationX: -yPos,
            duration: 1.5,
            ease: "power2.out"
          });
      };

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
         window.addEventListener('mousemove', handleMouseMove);
         return () => window.removeEventListener('mousemove', handleMouseMove);
      });

    }, comp);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={comp} className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div ref={blob1Ref} className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[128px] mix-blend-screen opacity-50" />
        <div ref={blob2Ref} className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[128px] mix-blend-screen opacity-50" />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-900/30 border border-brand-500/30 text-brand-300 text-xs font-medium mb-6 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              New: System Design Course
            </div>
            
            <h1 ref={titleRef} className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              <span className="block text-white">Master the</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-purple-400">
                Art of Algorithms
              </span>
            </h1>
            
            <p ref={subRef} className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              The ultimate platform for coding interviews. Join millions of developers solving problems in Python, Java, C++, and JavaScript. Real-time execution, Docker sandboxing, and deep performance metrics.
            </p>
            
            <div ref={btnRef} className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a href="#" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold transition-all shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 group">
                Start Solving
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gray-800/50 hover:bg-gray-700/50 border border-white/10 text-white font-semibold transition-all backdrop-blur-sm flex items-center justify-center gap-2">
                View Problems
              </a>
            </div>
            
            <div ref={statRef} className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-gray-500 text-sm font-medium">
               <div className="flex items-center gap-2">
                 <Terminal size={18} className="text-brand-500" /> <span>4000+ Problems</span>
               </div>
               <div className="flex items-center gap-2">
                 <Cpu size={18} className="text-purple-500" /> <span>15ms Latency</span>
               </div>
               <div className="flex items-center gap-2">
                 <Globe size={18} className="text-green-500" /> <span>50+ Languages</span>
               </div>
            </div>
          </div>

          {/* Visual Content (3D-ish Card) */}
          <div className="hidden lg:block lg:col-span-6 mt-12 lg:mt-0 perspective-1000">
            <div ref={visualRef} className="relative transform rotate-y-12 transition-transform duration-100 ease-out preserve-3d">
              {/* Main Card */}
              <div className="relative rounded-2xl bg-[#1e1e1e] border border-white/10 shadow-2xl overflow-hidden ring-1 ring-white/5">
                {/* Window Controls */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#252526] border-b border-white/5">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  <div className="ml-4 px-3 py-1 bg-black/20 rounded text-[10px] text-gray-400 font-mono flex items-center gap-2">
                    <Terminal size={10} />
                    solution.py
                  </div>
                </div>
                
                {/* Code Content */}
                <div className="p-6 font-mono text-sm leading-relaxed text-gray-300">
                  <div className="flex group">
                    <div className="w-8 text-gray-600 select-none text-right pr-4 group-hover:text-gray-400 transition-colors">1</div>
                    <div><span className="text-purple-400">class</span> <span className="text-yellow-300">Solution</span>:</div>
                  </div>
                  <div className="flex group">
                    <div className="w-8 text-gray-600 select-none text-right pr-4 group-hover:text-gray-400 transition-colors">2</div>
                    <div className="pl-4"><span className="text-purple-400">def</span> <span className="text-blue-400">twoSum</span>(self, nums, target):</div>
                  </div>
                  <div className="flex group">
                    <div className="w-8 text-gray-600 select-none text-right pr-4 group-hover:text-gray-400 transition-colors">3</div>
                    <div className="pl-8 text-gray-500"># Use a hash map for O(n) time</div>
                  </div>
                  <div className="flex group">
                    <div className="w-8 text-gray-600 select-none text-right pr-4 group-hover:text-gray-400 transition-colors">4</div>
                    <div className="pl-8">prevMap = {}</div>
                  </div>
                  <div className="flex group">
                    <div className="w-8 text-gray-600 select-none text-right pr-4 group-hover:text-gray-400 transition-colors">5</div>
                    <div className="pl-8"><span className="text-purple-400">for</span> i, n <span className="text-purple-400">in</span> <span className="text-yellow-300">enumerate</span>(nums):</div>
                  </div>
                  <div className="flex group">
                    <div className="w-8 text-gray-600 select-none text-right pr-4 group-hover:text-gray-400 transition-colors">6</div>
                    <div className="pl-12">diff = target - n</div>
                  </div>
                  <div className="flex group">
                    <div className="w-8 text-gray-600 select-none text-right pr-4 group-hover:text-gray-400 transition-colors">7</div>
                    <div className="pl-12"><span className="text-purple-400">if</span> diff <span className="text-purple-400">in</span> prevMap:</div>
                  </div>
                  <div className="flex group">
                    <div className="w-8 text-gray-600 select-none text-right pr-4 group-hover:text-gray-400 transition-colors">8</div>
                    <div className="pl-16"><span className="text-purple-400">return</span> [prevMap[diff], i]</div>
                  </div>
                  <div className="flex group">
                    <div className="w-8 text-gray-600 select-none text-right pr-4 group-hover:text-gray-400 transition-colors">9</div>
                    <div className="pl-12">prevMap[n] = i</div>
                  </div>
                </div>

                {/* Success Overlay Animation */}
                <div className="absolute bottom-6 right-6 px-4 py-2 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg flex items-center gap-2 text-sm font-medium animate-bounce shadow-lg shadow-green-900/20">
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                   Accepted (42ms)
                </div>
              </div>

              {/* Decorative elements behind */}
              <div className="absolute -z-10 top-6 -right-6 w-full h-full rounded-2xl bg-brand-600/5 border border-brand-500/10 backdrop-blur-sm" />
              <div className="absolute -z-20 top-12 -right-12 w-full h-full rounded-2xl bg-brand-600/5 border border-brand-500/5 backdrop-blur-[2px]" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};