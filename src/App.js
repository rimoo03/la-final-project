import React from 'react';
import { User, BookOpen, Tool, Shield, Cpu, Bike, MessageSquare } from 'lucide-react';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-slate-950 text-slate-200 min-h-screen font-sans">
      <header className="flex flex-col items-center py-20 bg-slate-900/50 border-b border-slate-800">
        <div className="relative">
          <img 
            src="/me.jpg" 
            alt="Thanh La" 
            className="w-32 h-32 rounded-2xl border-2 border-slate-700 mb-6 object-cover shadow-2xl"
          />
          <div className="absolute -bottom-2 -right-2 bg-green-500 w-5 h-5 rounded-full border-4 border-slate-900"></div>
        </div>
        <h1 className="text-4xl font-black tracking-tight text-white uppercase">THANH LA</h1>
        <p className="text-slate-400 mt-2 font-medium tracking-wide flex items-center gap-2">
          <Shield size={18} className="text-blue-500" /> IT STUDENT | NETWORK & SECURITY
        </p>
      </header>

      <main className="max-w-3xl mx-auto p-8 pb-24 space-y-24">
        <AboutMe />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <Education />
          <Skills />
        </div>

        {/* Feature: Interests with Icons */}
        <section className="bg-slate-900/30 p-8 rounded-xl border border-slate-800/50">
          <h2 className="text-sm font-bold text-blue-400 tracking-widest uppercase mb-6 flex items-center gap-2">
            <Cpu size={16} /> Currently Into
          </h2>
          <div className="grid grid-cols-2 gap-6 text-slate-400 text-sm font-medium">
            <div className="flex items-center gap-3">
              <Cpu className="text-slate-600" size={20} /> PC Hardware & Specs
            </div>
            <div className="flex items-center gap-3">
              <Bike className="text-slate-600" size={20} /> Motorcycle Performance
            </div>
            <div className="flex items-center gap-3">
              <BookOpen className="text-slate-600" size={20} /> React Development
            </div>
            <div className="flex items-center gap-3">
              <Shield className="text-slate-600" size={20} /> Network Troubleshooting
            </div>
          </div>
        </section>

        <Experience />
        <Contact />
      </main>

      <footer className="text-center py-12 border-t border-slate-900 text-slate-600 text-[10px] uppercase tracking-[0.2em]">
        CC14 | WEB APPLICATION DEVELOPMENT | UC 2026
      </footer>
    </div>
  );
}

export default App;