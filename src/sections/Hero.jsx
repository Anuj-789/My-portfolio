import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Hero3D from '../components/Hero3D.jsx';
import { personalInfo } from '../data/personalInfo.js';

export default function Hero() {
  const reduce = useReducedMotion();
  const item = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  });

  const socials = [
    { label: 'GitHub', href: personalInfo.github, icon: FaGithub, external: true },
    { label: 'LinkedIn', href: personalInfo.linkedin, icon: FaLinkedin, external: true },
    { label: 'Email', href: `mailto:${personalInfo.email}`, icon: Mail, external: false },
  ];

  return (
    <section id="home" className="section-pad relative flex min-h-screen items-center pt-28 md:pt-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <motion.span {...item(0)} className="chip border-brand/40 bg-brand/10 text-brand">
            <MapPin size={13} /> {personalInfo.status} · {personalInfo.location}
          </motion.span>

          <motion.h1
            {...item(1)}
            className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl xl:text-6xl"
          >
            Hi, I&apos;m <span className="gradient-text">{personalInfo.name}</span>
          </motion.h1>

          <motion.p {...item(2)} className="mt-3 font-display text-lg font-semibold text-brand sm:text-xl">
            {personalInfo.role}
          </motion.p>

          <motion.p {...item(3)} className="mx-auto mt-5 max-w-xl text-base leading-relaxed lg:mx-0">
            {personalInfo.intro}
          </motion.p>

          <motion.div {...item(4)} className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href={personalInfo.resume} download className="btn-primary">
              <Download size={16} /> Download Resume
            </a>
            <a href="#projects" className="btn-outline">
              View Projects <ArrowDown size={16} />
            </a>
          </motion.div>

          <motion.div {...item(5)} className="mt-8 flex justify-center gap-3 lg:justify-start">
            {socials.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="glass grid h-11 w-11 place-items-center rounded-full text-heading transition duration-300 hover:-translate-y-1 hover:border-brand hover:text-brand hover:shadow-glow"
              >
                <Icon size={19} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.85, rotateY: -25 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <Hero3D image={personalInfo.profileImage} name={personalInfo.name} />
        </motion.div>
      </div>
    </section>
  );
}
