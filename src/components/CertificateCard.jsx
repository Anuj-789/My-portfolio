import { Award, Calendar, Eye } from 'lucide-react';
import Tilt3D from './Tilt3D.jsx';
import Reveal from './Reveal.jsx';

export default function CertificateCard({ certificate, onView, delay = 0 }) {
  return (
    <Reveal delay={delay} className="h-full">
      <Tilt3D className="card3d flex h-full flex-col p-6">
        <div className="depth-2 mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent text-white shadow-soft">
          <Award size={24} />
        </div>
        <h4 className="depth-1 text-lg font-semibold leading-snug">{certificate.title}</h4>
        <p className="mt-2 text-sm text-body">{certificate.organization}</p>
        <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-brand">
          <Calendar size={15} /> {certificate.year}
        </div>
        <button
          type="button"
          onClick={() => onView({ title: certificate.title, file: certificate.file })}
          className="btn-outline depth-2 mt-auto self-start !py-2 text-xs"
          style={{ marginTop: '1.25rem' }}
        >
          <Eye size={15} /> View Certificate
        </button>
      </Tilt3D>
    </Reveal>
  );
}
