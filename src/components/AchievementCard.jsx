import { Medal, Mic, Rocket, Trophy } from 'lucide-react';
import Tilt3D from './Tilt3D.jsx';
import Reveal from './Reveal.jsx';

const icons = { trophy: Trophy, medal: Medal, rocket: Rocket, mic: Mic };

export default function AchievementCard({ achievement, delay = 0 }) {
  const Icon = icons[achievement.icon] || Trophy;
  return (
    <Reveal delay={delay} className="h-full">
      <Tilt3D className="card3d relative h-full overflow-hidden p-6">
        <span className="absolute right-4 top-4 rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand ring-1 ring-brand/30">
          {achievement.year}
        </span>
        <div className="depth-2 mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-accent text-white shadow-glow">
          <Icon size={28} />
        </div>
        <h4 className="depth-1 pr-14 text-lg font-semibold leading-snug">{achievement.title}</h4>
        {achievement.event && (
          <p className="mt-2 text-sm font-medium text-heading">{achievement.event}</p>
        )}
        {achievement.organization && (
          <p className="mt-1 text-sm text-body">{achievement.organization}</p>
        )}
        {achievement.participation && (
          <p className="mt-2 text-sm italic text-body">{achievement.participation}</p>
        )}
      </Tilt3D>
    </Reveal>
  );
}
