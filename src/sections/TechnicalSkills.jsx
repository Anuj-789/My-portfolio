import SectionTitle from '../components/SectionTitle.jsx';
import SkillCard from '../components/SkillCard.jsx';
import { skillCategories } from '../data/skills.js';

export default function TechnicalSkills() {
  return (
    <section id="skills" className="section-pad bg-alt/60 backdrop-blur-sm">
      <div className="container-x">
        <SectionTitle
          eyebrow="Technical Skills"
          title="What I Work With"
          subtitle="Languages, frameworks, databases and concepts I use to build full-stack applications."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((c, i) => (
            <SkillCard key={c.title} category={c} delay={(i % 3) * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
