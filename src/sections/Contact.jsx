import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle.jsx';
import Tilt3D from '../components/Tilt3D.jsx';
import Reveal from '../components/Reveal.jsx';
import { personalInfo } from '../data/personalInfo.js';

// In development the Vite proxy forwards /api to the backend. In production set VITE_API_URL
// to your deployed backend URL (this is a public URL, NOT a secret).
const API_BASE = import.meta.env.VITE_API_URL || '';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const initialValues = { name: '', email: '', message: '' };

function validate({ name, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).';
  if (!EMAIL_RE.test(email.trim())) errors.email = 'Please enter a valid email address.';
  if (message.trim().length < 10) errors.message = 'Message should be at least 10 characters.';
  if (message.trim().length > 2000) errors.message = 'Message must be under 2000 characters.';
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [feedback, setFeedback] = useState('');
  const submittingRef = useRef(false); // blocks duplicate submissions

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    if (status !== 'loading') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    submittingRef.current = true;
    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not send your message. Please try again.');
      }

      setStatus('success');
      setFeedback(data.message || 'Thank you! Your message has been sent.');
      setValues(initialValues); // clear only after real success
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof TypeError
          ? 'Cannot reach the server. Please check your connection and try again.'
          : err.message
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const info = [
    { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: Mail },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/anuj-k-549184327',
      href: personalInfo.linkedin,
      icon: FaLinkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/Anuj-789',
      href: personalInfo.github,
      icon: FaGithub,
      external: true,
    },
    { label: 'Location', value: personalInfo.location, icon: MapPin },
  ];

  const loading = status === 'loading';

  return (
    <section id="contact" className="section-pad bg-alt/60 backdrop-blur-sm">
      <div className="container-x">
        <SectionTitle
          eyebrow="Contact"
          title="Let's Talk"
          subtitle="Have a project, an opportunity or just want to say hi? Send me a message."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left: info */}
          <Reveal className="lg:col-span-2">
            <Tilt3D className="card3d h-full p-6 sm:p-8" max={5}>
              <h3 className="depth-1 text-xl font-bold">Contact Information</h3>
              <ul className="mt-6 space-y-5">
                {info.map(({ label, value, href, icon: Icon, external }) => (
                  <li key={label} className="flex items-center gap-4">
                    <span className="depth-2 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent text-white shadow-soft">
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-brand">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="block break-all text-sm font-medium text-heading hover:text-brand"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-heading">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Tilt3D>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate className="card3d space-y-5 p-6 sm:p-8">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-heading">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  value={values.name}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  className="input-field"
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-heading">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={120}
                  value={values.email}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  className="input-field"
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-heading">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  maxLength={2000}
                  value={values.message}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="How can I help you?"
                  aria-invalid={!!errors.message}
                  className="input-field resize-y"
                />
                {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>

              <div aria-live="polite">
                {status === 'success' && (
                  <p className="flex items-start gap-2 rounded-xl border border-green-500/40 bg-green-500/10 p-3 text-sm text-heading">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-green-500" /> {feedback}
                  </p>
                )}
                {status === 'error' && (
                  <p className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-heading">
                    <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-500" /> {feedback}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
