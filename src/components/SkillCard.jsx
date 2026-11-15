import Tilt3D from './Tilt3D.jsx';
import Reveal from './Reveal.jsx';

export default function SkillCard({ category, delay = 0 }) {
  const Icon = category.icon;
  return (
    <Reveal delay={delay} className="h-full">
      <Tilt3D className="card3d h-full p-6">
        <div className="depth-2 mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent text-white shadow-soft">
          <Icon size={24} />
        </div>
        <h3 className="depth-1 mb-4 text-lg font-semibold">{category.title}</h3>
        <ul className="depth-1 flex flex-wrap gap-2">
          {category.items.map((item) => (
            <li
              key={item}
              className="chip transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand"
            >
              {item}
            </li>
          ))}
        </ul>
      </Tilt3D>
    </Reveal>
  );
}
