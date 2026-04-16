import React from 'react';

const Skills = () => {
  const skills = ["HTML/CSS", "React/JSX", "Python", "Tkinter GUI", "Tailwind CSS", "Technical Troubleshooting"];

  return (
    <section>
      <h2 className="text-xl font-bold mb-4 border-b border-gray-800 pb-2 italic text-gray-300">// SKILLS</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span key={index} className="bg-slate-800 text-slate-300 px-3 py-1 rounded-md text-xs font-semibold border border-slate-700">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;