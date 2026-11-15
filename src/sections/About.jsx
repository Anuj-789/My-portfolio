import {
  Compass,
  Lightbulb,
  Rocket,
  Target,
  User,
  Zap,
  Brain,
  Sparkles,
  Puzzle,
  Shuffle,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import Tilt3D from '../components/Tilt3D.jsx';
import Reveal from '../components/Reveal.jsx';
import { personalInfo } from '../data/personalInfo.js';

const blocks = [
  {
    title: 'Professional Introduction',
    icon: User,
    text: personalInfo.intro,
    span: 'md:col-span-2',
  },
  {
    title: 'Development Journey',
    icon: Compass,
    text: 'Started with HTML, CSS and JavaScript, and gradually learned React.js, Node.js, Express.js and MongoDB by building real-world projects.',
  },
  {
    title: 'Technical Interests',
    icon: Lightbulb,
    text: 'Interested in Full Stack Development, REST APIs, Database Management, AI and modern web technologies.',
  },
  {
    title: 'Career Goals',
    icon: Target,
    text: 'Aspiring to become a skilled Software Engineer and build innovative solutions that solve real-world problems.',
  },
];

const strengths = [
  { label: 'Quick Learner', icon: Zap },
  { label: 'Problem Solver', icon: Puzzle },
  { label: 'Self-Motivated', icon: Rocket },
  { label: 'Adaptable', icon: Shuffle },
  { label: 'Creative Thinker', icon: Sparkles },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <SectionTitle
          eyebrow="About Me"
          title="Who I Am"
          subtitle="A quick look at my journey, interests and goals."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {blocks.map((b, i) => {
            const Icon = b.icon;
            return (
              <Reveal key={b.title} delay={i * 0.08} className={`h-full ${b.span || ''}`}>
                <Tilt3D className="card3d h-full p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="depth-2 grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent text-white shadow-soft">
                      <Icon size={24} />
                    </div>
                    <div className="depth-1">
                      <h3 className="text-lg font-semibold">{b.title}</h3>
                      <p className="mt-2 leading-relaxed">{b.text}</p>
                    </div>
                  </div>
                </Tilt3D>
              </Reveal>
            );
          })}

          <Reveal delay={0.3} className="h-full md:col-span-2">
            <Tilt3D className="card3d h-full p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="depth-2 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent text-white shadow-soft">
                  <Brain size={24} />
                </div>
                <h3 className="depth-1 text-lg font-semibold">Personal Strengths</h3>
              </div>
              <ul className="depth-1 mt-5 flex flex-wrap gap-3">
                {strengths.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm font-medium text-heading transition duration-300 hover:-translate-y-1 hover:shadow-soft"
                  >
                    <Icon size={15} className="text-brand" /> {label}
                  </li>
                ))}
              </ul>
            </Tilt3D>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
