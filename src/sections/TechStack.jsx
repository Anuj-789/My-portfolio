import { motion, useReducedMotion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import { techStackGroups } from '../data/skills.js';

function TechCard({ tech, index }) {
  const reduce = useReducedMotion();
  const Icon = tech.icon;
  return (
    <motion.li
      whileHover={reduce ? undefined : { y: -8, rotateX: 12, rotateY: -10, scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      style={{ transformPerspective: 700 }}
      className="card3d group flex flex-col items-center gap-3 p-5 text-center"
    >
      <span
        className="float-mid grid h-14 w-14 place-items-center rounded-2xl bg-alt"
        style={{ animationDelay: `${(index % 5) * -0.8}s` }}
      >
        <Icon
          size={30}
          className="transition duration-300 group-hover:scale-110"
          style={tech.color ? { color: tech.color } : undefined}
        />
      </span>
      <span className="text-sm font-semibold text-heading">{tech.name}</span>
    </motion.li>
  );
}

export default function TechStack() {
  return (
    <section id="tech-stack" className="section-pad">
      <div className="container-x">
        <SectionTitle
          eyebrow="Tech Stack"
          title="Tools & Technologies"
          subtitle="The technologies I use to design, build, test and ship web applications."
        />

        <div className="space-y-12">
          {techStackGroups.map((group) => (
            <div key={group.title}>
              <Reveal>
                <h3 className="mb-5 flex items-center gap-3 text-xl font-semibold">
                  <span className="h-6 w-1.5 rounded-full bg-gradient-to-b from-brand to-accent" />
                  {group.title}
                </h3>
              </Reveal>
              <Reveal delay={0.05}>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {group.items.map((tech, i) => (
                    <TechCard key={tech.name} tech={tech} index={i} />
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
