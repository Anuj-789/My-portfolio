import Reveal from './Reveal.jsx';

export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      {eyebrow && (
        <span className="chip mb-4 border-brand/40 bg-brand/10 text-brand">{eyebrow}</span>
      )}
      <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-brand to-accent" />
      {subtitle && <p className="mt-5 text-base text-body sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}
