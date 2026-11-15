// Fixed, non-interactive 3D backdrop: soft blobs, a moving perspective grid and spinning cubes.
const cubes = [
  { top: '14%', left: '6%', size: 56, dur: 22, cls: 'float-slow' },
  { top: '30%', left: '88%', size: 72, dur: 28, cls: 'float-mid' },
  { top: '62%', left: '4%', size: 44, dur: 18, cls: 'float-mid' },
  { top: '74%', left: '92%', size: 60, dur: 24, cls: 'float-slow' },
];

export default function Background3D() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ perspective: '900px' }}
    >
      <div
        className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand/20 blur-3xl"
        style={{ animation: 'blob-move 14s ease-in-out infinite' }}
      />
      <div
        className="absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-accent/15 blur-3xl"
        style={{ animation: 'blob-move 18s ease-in-out infinite reverse' }}
      />

      {/* Perspective floor grid */}
      <div
        className="perspective-grid absolute inset-x-[-30%] bottom-[-10%] h-[55%] opacity-60"
        style={{ transform: 'rotateX(68deg)', transformOrigin: 'bottom' }}
      />

      {cubes.map((c, i) => (
        <div
          key={i}
          className={`absolute hidden md:block ${c.cls}`}
          style={{ top: c.top, left: c.left }}
        >
          <div className="cube" style={{ '--s': `${c.size}px`, '--d': `${c.dur}s` }}>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      ))}
    </div>
  );
}
