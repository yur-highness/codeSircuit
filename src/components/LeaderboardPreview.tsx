import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

import { Crown } from 'lucide-react';

const users = [
    { rank: 1, name: "AlexChen", solved: 1450, score: 2980, lang: "C++", country: "🇺🇸" },
    { rank: 2, name: "SarahDev", solved: 1390, score: 2850, lang: "Python", country: "🇨🇦" },
    { rank: 3, name: "CodeNinja", solved: 1340, score: 2790, lang: "Java", country: "🇮🇳" },
    { rank: 4, name: "AlgoBeast", solved: 1280, score: 2650, lang: "Rust", country: "🇩🇪" },
    { rank: 5, name: "ByteMaster", solved: 1200, score: 2500, lang: "Go", country: "🇬🇧" },
];

export const LeaderboardPreview: React.FC = () => {
  const containerRef = useRef(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(rowsRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        },
        x: -50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-[#0B0C10] relative overflow-hidden border-t border-white/5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Compete with the <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Best Developers</span>
                    </h2>
                    <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                        Join our weekly contests. Solve problems under pressure, climb the global rankings, and earn badges that showcase your expertise to potential employers.
                    </p>
                    
                    <div className="flex gap-4">
                        <div className="px-6 py-4 rounded-xl bg-gray-900 border border-white/10 hover:border-brand-500/30 transition-colors">
                            <div className="text-2xl font-bold text-white mb-1">Weekly</div>
                            <div className="text-sm text-gray-500">Contests</div>
                        </div>
                        <div className="px-6 py-4 rounded-xl bg-gray-900 border border-white/10 hover:border-brand-500/30 transition-colors">
                            <div className="text-2xl font-bold text-white mb-1">Global</div>
                            <div className="text-sm text-gray-500">Ranking</div>
                        </div>
                    </div>
                </div>

                <div className="relative perspective-1000">
                    {/* Glassmorphism Card */}
                    <div className="relative z-10 bg-[#151516]/80 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl transform rotate-y-[-5deg] hover:rotate-y-0 transition-transform duration-500">
                        <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                            <span className="font-semibold text-white">Global Leaderboard</span>
                            <span className="text-xs text-green-400 flex items-center gap-1.5 bg-green-500/10 px-2 py-1 rounded-full border border-green-500/20">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> 
                                Live Updates
                            </span>
                        </div>
                        
                        <div className="p-2 space-y-1">
                            {users.map((user, i) => (
                                <div 
                                    key={i}
                                    ref={(el: HTMLDivElement | null) => {
  if (el) {
    rowsRef.current[i] = el;
  }
}}
                                    className={`flex items-center justify-between p-3 rounded-lg border ${
                                        i === 0 ? 'bg-gradient-to-r from-yellow-500/10 to-transparent border-yellow-500/20' : 
                                        'bg-transparent hover:bg-white/5 border-transparent'
                                    } transition-colors group cursor-pointer`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shadow-lg ${
                                            i === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-black' : 
                                            i === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-black' : 
                                            i === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-700 text-white' : 'bg-gray-800 text-gray-400 border border-white/10'
                                        }`}>
                                            {i <= 2 ? <Crown size={14} fill="currentColor" /> : user.rank}
                                        </div>
                                        <div>
                                            <div className="font-medium text-white flex items-center gap-2 group-hover:text-brand-400 transition-colors">
                                                {user.name} 
                                                <span className="text-xs opacity-50 text-gray-400">{user.country}</span>
                                            </div>
                                            <div className="text-xs text-gray-500">{user.lang}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-mono font-bold text-white group-hover:text-brand-400 transition-colors">{user.score}</div>
                                        <div className="text-xs text-gray-500">{user.solved} Solved</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Background Glow */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-brand-600 to-purple-600 rounded-2xl blur-3xl opacity-20 -z-10 animate-pulse"></div>
                </div>
            </div>
        </div>
    </section>
  );
};