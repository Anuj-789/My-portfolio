import CertificateCard from '../components/CertificateCard.jsx';
import { certifications } from '../data/certifications.js';

// Sub-section of the "Certifications & Achievements" section.
export default function Certifications({ onView }) {
  return (
    <div>
      <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold">
        <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-brand to-accent" />
        Certifications
      </h3>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c, i) => (
          <CertificateCard key={c.id} certificate={c} onView={onView} delay={i * 0.08} />
        ))}
      </div>
    </div>
  );
}
