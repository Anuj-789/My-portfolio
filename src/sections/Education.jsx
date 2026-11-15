import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import Tilt3D from '../components/Tilt3D.jsx';
import Reveal from '../components/Reveal.jsx';
import { education } from '../data/education.js';

function CgpaRing({ value, max }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / max);
  return (
    <div className="relative grid h-36 w-36 place-items-center">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="rgb(var(--line))" strokeWidth="9" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="rgb(var(--brand))"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute text-center">
        <p className="font-display text-3xl font-bold text-heading">{value}</p>
        <p className="text-xs font-medium">CGPA / {max}</p>
      </div>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="section-pad bg-alt/60 backdrop-blur-sm">
      <div className="container-x">
        <SectionTitle eyebrow="Education" title="Academic Background" />

        <Reveal className="mx-auto max-w-3xl">
          <Tilt3D className="card3d p-6 sm:p-8" max={6}>
            <div className="flex flex-col items-center gap-8 sm:flex-row">
              <div className="depth-2 shrink-0">
                <CgpaRing value={education.cgpa} max={education.cgpaMax} />
              </div>
              <div className="depth-1 text-center sm:text-left">
                <div className="mb-3 inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent text-white shadow-soft">
                  <GraduationCap size={24} />
                </div>
                <h3 className="text-xl font-bold sm:text-2xl">{education.degree}</h3>
                <p className="mt-2 flex items-center justify-center gap-1.5 font-medium text-brand sm:justify-start">
                  <MapPin size={15} /> {education.college}
                </p>
                <p className="mt-2 flex items-center justify-center gap-1.5 sm:justify-start">
                  <Calendar size={15} className="text-brand" /> {education.duration}
                </p>
              </div>
            </div>
          </Tilt3D>
        </Reveal>
      </div>
    </section>
  );
}
