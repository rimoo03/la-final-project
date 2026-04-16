import React from 'react';

const Experience = () => {
  return (
    <section className="p-6 bg-white rounded-lg shadow-md border-l-4 border-purple-500">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Projects & Research</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-purple-600">NeoTuner - Web Project</h3>
          <p className="text-gray-600 italic">March 2026</p>
          <p className="mt-2 text-gray-700">Developed a responsive landing page for high-performance motorcycle accessories using HTML and CSS, deployed via GitHub Pages.</p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-purple-600">Gene Therapy Research Paper</h3>
          <p className="text-gray-600 italic">March 2026</p>
          <p className="mt-2 text-gray-700">Collaborated on a research paper analyzing the effects and efficacy of gene therapy in modern cancer treatments.</p>
        </div>
      </div>
    </section>
  );
};

export default Experience;