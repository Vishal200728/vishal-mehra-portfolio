import React, { useState, useMemo } from 'react';

const SKILLS = [
  { name: 'HTML5', category: 'Frontend', percent: 95 },
  { name: 'CSS3', category: 'Frontend', percent: 92 },
  { name: 'React', category: 'Frontend', percent: 90 },
  { name: 'Tailwind CSS', category: 'Frontend', percent: 90 },
  { name: 'JavaScript', category: 'Frontend', percent: 88 },
  { name: 'Node.js', category: 'Backend', percent: 85 },
  { name: 'Express', category: 'Backend', percent: 85 },
  { name: 'MongoDB', category: 'Backend', percent: 80 },
  { name: 'GitHub', category: 'Tools', percent: 85 },
  { name: 'Cloudinary', category: 'Tools', percent: 75 },
];

function SkillRing({ percent }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative flex h-24 w-24 items-center justify-center">
      <svg className="h-24 w-24 -rotate-90" viewBox="0 0 84 84" aria-hidden="true">
        <defs>
          <linearGradient id="glacierAquaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1579E6" />
            <stop offset="100%" stopColor="#00B3A6" />
          </linearGradient>
        </defs>
        <circle cx="42" cy="42" r={radius} fill="none" stroke="#EAF6FF" strokeWidth="7" />
        <circle
          cx="42"
          cy="42"
          r={radius}
          fill="none"
          stroke="url(#glacierAquaGrad)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <span className="absolute text-sm font-bold text-[#0A1F44]">{percent}%</span>
    </div>
  );
}

export default function Skills() {
  const [skillCategory, setSkillCategory] = useState('All');

  const filteredSkills = useMemo(() => {
    if (skillCategory === 'All') return SKILLS;
    return SKILLS.filter((s) => s.category === skillCategory);
  }, [skillCategory]);

  return (
    <section id="skills" className="scroll-mt-20 border-t border-[#C7E6F5] py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#008F85]">Skills</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0A1F44] sm:text-3xl">
            Technologies & Skill Matrix
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          {['All', 'Frontend', 'Backend', 'Tools'].map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={skillCategory === cat}
              onClick={() => setSkillCategory(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                skillCategory === cat
                  ? 'bg-[#1579E6] text-white shadow-sm'
                  : 'border border-[#C7E6F5] bg-white text-[#0D3E7C] hover:border-[#00B3A6] hover:bg-[#F4FAFF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center rounded-xl border border-[#C7E6F5] bg-white p-5 text-center shadow-sm transition-colors hover:border-[#00B3A6]"
          >
            <SkillRing percent={skill.percent} />
            <h3 className="mt-3 text-sm font-bold text-[#0A1F44]">{skill.name}</h3>
            <span className="mt-1 rounded-full bg-[#EAF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0D3E7C]">
              {skill.category}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}