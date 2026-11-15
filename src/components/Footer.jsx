import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { footerLinks, personalInfo } from '../data/personalInfo.js';

export default function Footer() {
  const socials = [
    { label: 'GitHub', href: personalInfo.github, icon: FaGithub, external: true },
    { label: 'LinkedIn', href: personalInfo.linkedin, icon: FaLinkedin, external: true },
    { label: 'Email', href: `mailto:${personalInfo.email}`, icon: Mail, external: false },
  ];

  return (
    <footer className="border-t border-line bg-alt/70 px-4 py-12 backdrop-blur sm:px-6 lg:px-8">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">
            <span className="gradient-text">{personalInfo.name}</span>
          </p>
          <p className="mt-1 text-sm font-medium text-brand">{personalInfo.shortRole}</p>
          <div className="mt-5 flex gap-3">
            {socials.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-heading transition duration-300 hover:-translate-y-1 hover:border-brand hover:text-brand"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <p className="mb-3 text-sm font-semibold text-heading">Quick Navigation</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {footerLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="transition hover:text-brand">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:text-right">
          <a href="#home" className="btn-outline">
            <ArrowUp size={16} /> Back to Top
          </a>
        </div>
      </div>
      <p className="container-x mt-10 border-t border-line pt-6 text-center text-sm">
        © 2026 Anuj Kumar. All Rights Reserved.
      </p>
    </footer>
  );
}
