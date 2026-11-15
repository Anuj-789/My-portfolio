import { ExternalLink, FolderGit2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Tilt3D from './Tilt3D.jsx';
import Reveal from './Reveal.jsx';
import SafeImage from './SafeImage.jsx';

export default function ProjectCard({ project, delay = 0 }) {
  const { title, subtitle, description, tech, image, liveUrl, githubUrl } = project;

  const fallback = (
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand/30 to-accent/30">
      <FolderGit2 size={48} className="text-brand" />
    </div>
  );

  return (
    <Reveal delay={delay} className="h-full">
      <Tilt3D className="card3d flex h-full flex-col overflow-hidden" max={7}>
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-alt">
          <SafeImage
            src={image}
            alt={`${title} preview`}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
            fallback={fallback}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="depth-1 text-xl font-bold">{title}</h3>
          <p className="mt-1 text-sm font-medium text-brand">{subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-body">{description}</p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {tech.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>

          <div className="depth-2 mt-auto flex flex-wrap gap-3 pt-6">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !px-5 !py-2.5 text-xs"
              >
                <ExternalLink size={15} /> Live Demo
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} on GitHub`}
                className="btn-outline !px-5 !py-2.5 text-xs"
              >
                <FaGithub size={15} /> GitHub
              </a>
            )}
          </div>
        </div>
      </Tilt3D>
    </Reveal>
  );
}
