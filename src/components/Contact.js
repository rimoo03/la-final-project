import React from 'react';
import { Mail, Phone, Camera } from 'lucide-react';

const Contact = () => {
  return (
    <section className="bg-slate-900/50 p-8 rounded-xl border border-slate-800 text-center">
      <h2 className="text-xl font-bold mb-8 text-white uppercase tracking-widest">Get In Touch</h2>
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-slate-400 mb-8">
        <div className="flex items-center gap-2 hover:text-blue-400 transition-colors cursor-default">
          <Mail size={18} className="text-blue-500" />
          <span>billyrimoo@gmail.com</span>
        </div>
        <div className="flex items-center gap-2 hover:text-blue-400 transition-colors cursor-default">
          <Phone size={18} className="text-blue-500" />
          <span>09193584366</span>
        </div>
        <div className="flex items-center gap-2 hover:text-blue-400 transition-colors cursor-default">
          <Camera size={18} className="text-blue-500" />
          <span>@billyrimorin</span>
        </div>
      </div>

      {/* This is the interactive part for your Step 4 */}
      <button 
        onClick={() => window.location.href = 'mailto:billyrimoo@gmail.com'}
        className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 hover:scale-105 transition-all shadow-lg"
      >
        Email Me Directly
      </button>
    </section>
  );
};

export default Contact;