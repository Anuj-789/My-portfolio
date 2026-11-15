import { ArrowUpRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Reveal from '../components/Reveal.jsx';
import { moreProjectsUrl, projects } from '../data/projects.js';

export default function Projects() {
  return (
    <section id="projects" className="section-pad bg-alt/60 backdrop-blur-sm">
      <div className="container-x">
        <SectionTitle
          eyebrow="Projects"
          title="Things I've Built"
          subtitle="Full-stack applications built with the MERN stack and modern tools."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={(i % 2) * 0.1} />
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href={moreProjectsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Visit More Projects <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
