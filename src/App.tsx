import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Workflow } from './components/Workflow';
import { CodePreview } from './components/CodePreview';
import { LeaderboardPreview } from './components/LeaderboardPreview';
import { Stats } from './components/Stats';
import { TrustedBy } from './components/TrustedBy';
import { StudyPlans } from './components/StudyPlans';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  // Global animation setup or context could go here
  useEffect(() => {
    // Optional: Smooth scroll setup or global cursor effects
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white selection:bg-brand-500 selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <TrustedBy />
        <Features />
        <Workflow />
        <StudyPlans />
        <CodePreview />
        <LeaderboardPreview />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;