import { useState } from 'react';
import { Briefcase, Calendar, Eye } from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import Tilt3D from '../components/Tilt3D.jsx';
import Reveal from '../components/Reveal.jsx';
import CertificateViewer from '../components/CertificateViewer.jsx';
import { internships } from '../data/experience.js';

export default function Experience() {
  const [viewing, setViewing] = useState(null);

  return (
    <section id="experience" className="section-pad">
      <div className="container-x">
        <SectionTitle
          eyebrow="Experience"
          title="Internships"
          subtitle="Hands-on learning through industry-backed internship programmes."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Timeline line */}
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-brand via-accent to-transparent md:left-6" />

          <ol className="space-y-10">
            {internships.map((job, i) => (
              <li key={job.id} className="relative pl-14 md:pl-16">
                <span className="absolute left-0 top-6 grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-accent text-white shadow-glow md:h-12 md:w-12">
                  <Briefcase size={18} />
                </span>
                <Reveal delay={i * 0.1}>
                  <Tilt3D className="card3d p-6">
                    <h3 className="depth-1 text-xl font-bold">{job.title}</h3>
                    <p className="mt-1 text-sm font-medium text-brand">{job.organization}</p>
                    <p className="mt-3 flex items-center gap-1.5 text-sm">
                      <Calendar size={15} className="text-brand" /> {job.duration}
                    </p>
                    <p className="mt-3 leading-relaxed">{job.description}</p>
                    <button
                      type="button"
                      className="btn-outline depth-2 mt-5 !py-2 text-xs"
                      onClick={() => setViewing({ title: `${job.title} — Certificate`, file: job.certificate })}
                    >
                      <Eye size={15} /> View Certificate
                    </button>
                  </Tilt3D>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <CertificateViewer certificate={viewing} onClose={() => setViewing(null)} />
    </section>
  );
}
