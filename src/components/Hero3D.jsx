import { SiReact, SiNodedotjs, SiExpress, SiMongodb } from 'react-icons/si';
import SafeImage from './SafeImage.jsx';
import Tilt3D from './Tilt3D.jsx';

const orbitItems = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'Express', icon: SiExpress, color: null },
];
const ORBIT_SECONDS = 20;

// Hero visual: a tilting profile card with MERN logos orbiting around it in real 3D.
export default function Hero3D({ image, name }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('');

  const fallback = (
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand to-accent font-display text-7xl font-bold text-white">
      {initials}
    </div>
  );

  return (
    <div
      className="relative mx-auto grid aspect-square w-full max-w-[26rem] place-items-center"
      style={{ perspective: '1100px' }}
    >
      {/* Glow */}
      <div className="absolute inset-6 rounded-full bg-gradient-to-br from-brand/40 to-accent/30 blur-3xl" />

      {/* Orbit ring (viewed from slightly above) */}
      <div
        className="absolute inset-0"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-14deg)' }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/40"
          style={{ transform: 'translate(-50%, -50%) rotateX(78deg)' }}
        />
        {orbitItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={item.name}
              className="absolute left-1/2 top-1/2 -ml-6 -mt-6 h-12 w-12 [--r:11.5rem] max-sm:[--r:8.5rem]"
              style={{
                transformStyle: 'preserve-3d',
                animation: `orbit ${ORBIT_SECONDS}s linear infinite`,
                animationDelay: `${-(ORBIT_SECONDS / orbitItems.length) * i}s`,
              }}
            >
              <div
                title={item.name}
                className="glass grid h-12 w-12 place-items-center rounded-2xl shadow-soft"
              >
                <Icon size={24} style={item.color ? { color: item.color } : undefined} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Profile card */}
      <div className="relative z-10 w-[58%]">
        <Tilt3D className="rounded-3xl border border-brand/40 bg-card/80 p-2 shadow-glow backdrop-blur" max={14}>
          <div className="depth-2 aspect-[4/5] overflow-hidden rounded-2xl">
            <SafeImage
              src={image}
              alt={`${name} profile photo`}
              className="h-full w-full object-cover"
              fallback={fallback}
            />
          </div>
        </Tilt3D>
      </div>
    </div>
  );
}
