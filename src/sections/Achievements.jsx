import { useState } from 'react';
import SectionTitle from '../components/SectionTitle.jsx';
import AchievementCard from '../components/AchievementCard.jsx';
import CertificateViewer from '../components/CertificateViewer.jsx';
import Certifications from './Certifications.jsx';
import { achievements } from '../data/achievements.js';

// One section (id="achievements") containing two subsections: Certifications + Achievements.
export default function Achievements() {
  const [viewing, setViewing] = useState(null);

  return (
    <section id="achievements" className="section-pad">
      <div className="container-x space-y-16">
        <SectionTitle
          eyebrow="Certifications & Achievements"
          title="Recognition & Learning"
          subtitle="Certificates I have earned and awards won along the way."
        />

        <Certifications onView={setViewing} />

        <div>
          <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold">
            <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-brand to-accent" />
            Achievements
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((a, i) => (
              <AchievementCard key={a.id} achievement={a} delay={(i % 3) * 0.08} />
            ))}
          </div>
        </div>
      </div>

      <CertificateViewer certificate={viewing} onClose={() => setViewing(null)} />
    </section>
  );
}
