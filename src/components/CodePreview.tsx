import React, { useState, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { Play, Send, MoreHorizontal } from 'lucide-react';

const initialCode = `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        # Write your code here
        seen = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in seen:
                return [seen[complement], i]
            seen[num] = i
        return []`;

export const CodePreview: React.FC = () => {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const lineNumRef = useRef<HTMLDivElement>(null);
  const [code, setCode] = useState(initialCode);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imgRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%", 
          toggleActions: "play none none reverse"
        },
        y: 60,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (lineNumRef.current) {
      lineNumRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  const highlightCode = (source: string) => {
    return source.split('\n').map((line, i) => {
        // Simple heuristic parser for the demo
        let content = line;
        const commentIndex = line.indexOf('#');
        let comment = "";
        
        if (commentIndex !== -1) {
            content = line.slice(0, commentIndex);
            comment = line.slice(commentIndex);
        }

        // Highlight Keywords
        const highlighted = content
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\b(class|def|return|for|in|if|else|while|import|from)\b/g, '<span class="text-purple-400">$1</span>')
            .replace(/\b(self|print|len|range|enumerate|list|int|str|float)\b/g, '<span class="text-blue-400">$1</span>')
            .replace(/\b(Solution|List)\b/g, '<span class="text-yellow-300">$1</span>')
            .replace(/\b(\d+)\b/g, '<span class="text-orange-300">$1</span>');

        return (
            <div key={i} className="h-6 leading-6 whitespace-pre">
                <span dangerouslySetInnerHTML={{ __html: highlighted }} />
                {comment && <span className="text-gray-500 italic">{comment}</span>}
            </div>
        );
    });
  };

  const lineCount = code.split('\n').length;

  const handleRunCode = () => {
    setCode("Do you truly believe that any piece of code u write will run as expected");
  };

  return (
    <section ref={containerRef} className="py-24 relative overflow-hidden bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">A World-Class <span className="text-brand-400">IDE Experience</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Enjoy a clutter-free, dark-mode environment designed for deep focus. 
                Type directly in the editor below to try it out.
            </p>
        </div>

        {/* Mock UI Container */}
        <div ref={imgRef} className="relative rounded-xl border border-white/10 bg-[#1e1e1e] shadow-2xl overflow-hidden aspect-[16/9] md:aspect-[16/8] ring-1 ring-white/5 flex flex-col">
            {/* Header Mock */}
            <div className="h-12 border-b border-white/10 flex items-center px-4 justify-between bg-[#252526] shrink-0">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <MoreHorizontal className="text-gray-500" size={16} />
                        <div className="text-sm font-medium text-gray-300">1. Two Sum</div>
                    </div>
                    <div className="px-2 py-0.5 rounded text-[10px] bg-green-900/30 text-green-400 border border-green-700/30 font-medium">Easy</div>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={handleRunCode}
                        className="p-2 hover:bg-white/10 rounded-md text-gray-400 transition-colors"
                    >
                        <Play size={14}/>
                    </button>
                    <button 
                        onClick={handleRunCode}
                        className="px-3 py-1.5 bg-brand-600 hover:bg-brand-500 text-white text-xs font-medium rounded-md flex items-center gap-2 transition-colors shadow-lg shadow-brand-900/50"
                    >
                        <Send size={12}/> Submit
                    </button>
                </div>
            </div>

            {/* Split View */}
            <div className="flex flex-1 min-h-0">
                {/* Problem Description */}
                <div className="w-1/3 border-r border-white/10 p-6 hidden md:block overflow-y-auto custom-scrollbar bg-[#1e1e1e]">
                    <h3 className="text-lg font-semibold mb-4 text-white">Description</h3>
                    <div className="space-y-4 text-sm text-gray-300 leading-relaxed">
                        <p>Given an array of integers <code className="bg-white/10 px-1.5 py-0.5 rounded text-gray-200 font-mono text-xs">nums</code> and an integer <code className="bg-white/10 px-1.5 py-0.5 rounded text-gray-200 font-mono text-xs">target</code>, return indices of the two numbers such that they add up to <code className="bg-white/10 px-1.5 py-0.5 rounded text-gray-200 font-mono text-xs">target</code>.</p>
                        <p>You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.</p>
                        
                        <div className="mt-8">
                            <div className="font-semibold mb-3 text-white">Example 1:</div>
                            <div className="bg-[#2d2d2d] p-4 rounded-lg border border-white/5 font-mono text-xs shadow-inner">
                                <div className="mb-1"><span className="text-gray-400">Input:</span> <span className="text-gray-200">nums = [2,7,11,15], target = 9</span></div>
                                <div className="mb-1"><span className="text-gray-400">Output:</span> <span className="text-brand-400 font-bold">[0,1]</span></div>
                                <div><span className="text-gray-400">Explanation:</span> Because nums[0] + nums[1] == 9, we return [0, 1].</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Editor */}
                <div className="flex-1 bg-[#1e1e1e] flex flex-col relative group">
                    <div className="flex-1 flex overflow-hidden relative">
                        {/* Line Numbers */}
                        <div 
                            ref={lineNumRef}
                            className="w-12 border-r border-white/5 flex flex-col items-end pr-3 py-4 text-gray-600 text-xs font-mono select-none bg-[#1e1e1e] overflow-hidden"
                        >
                            {Array.from({ length: Math.max(lineCount, 15) }).map((_, i) => (
                                <div key={i} className="h-6 leading-6">{i + 1}</div>
                            ))}
                        </div>
                        
                        {/* Interactive Code Area */}
                        <div className="relative flex-1 h-full overflow-hidden">
                             {/* The actual textarea for input - transparent text but visible caret */}
                             <textarea
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                onScroll={handleScroll}
                                spellCheck="false"
                                className="absolute inset-0 w-full h-full p-4 font-mono text-sm leading-6 bg-transparent text-transparent caret-white resize-none outline-none z-10 whitespace-pre overflow-auto custom-scrollbar"
                                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
                             />
                             
                             {/* The Visual Highlight Layer - sits behind textarea */}
                             <div 
                                className="absolute inset-0 w-full min-h-full p-4 font-mono text-sm leading-6 text-gray-300 pointer-events-none z-0 whitespace-pre"
                                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
                             >
                                {highlightCode(code)}
                             </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-brand-900/10 via-transparent to-transparent mix-blend-overlay"></div>
        </div>
      </div>
    </section>
  );
};