import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FileWarning, Loader2, X } from 'lucide-react';

const isImage = (url) => /\.(png|jpe?g|webp|gif|svg)$/i.test(url || '');

/**
 * Modal viewer for a certificate PDF/image stored in /public.
 * Usage: <CertificateViewer certificate={{ title, file }} onClose={...} />  (null => closed)
 */
export default function CertificateViewer({ certificate, onClose }) {
  const [status, setStatus] = useState('loading'); // loading | ok | missing

  useEffect(() => {
    if (!certificate) return undefined;
    let cancelled = false;
    setStatus('loading');

    // The dev server answers missing files with index.html, so check the content type too.
    fetch(certificate.file, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        const valid = res.ok && (type.includes('pdf') || type.includes('image'));
        if (!cancelled) setStatus(valid ? 'ok' : 'missing');
      })
      .catch(() => !cancelled && setStatus('missing'));

    return () => {
      cancelled = true;
    };
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={certificate.title}
        >
          <motion.div
            className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-glow"
            initial={{ opacity: 0, scale: 0.92, rotateX: 12 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            style={{ transformPerspective: 1000 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
              <h3 className="truncate text-sm font-semibold sm:text-base">{certificate.title}</h3>
              <div className="flex shrink-0 items-center gap-2">
                {status === 'ok' && (
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline !px-3 !py-1.5 text-xs"
                  >
                    <ExternalLink size={14} /> <span className="hidden sm:inline">Open in new tab</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate viewer"
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-heading transition hover:border-brand hover:text-brand"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-alt">
              {status === 'loading' && (
                <div className="grid h-full place-items-center text-brand">
                  <Loader2 className="animate-spin" size={32} />
                </div>
              )}
              {status === 'missing' && (
                <div className="grid h-full place-items-center p-6 text-center">
                  <div>
                    <FileWarning className="mx-auto mb-3 text-brand" size={40} />
                    <p className="font-semibold text-heading">Certificate not available yet</p>
                    <p className="mt-1 text-sm text-body">
                      This file will be added soon. Please check back later.
                    </p>
                  </div>
                </div>
              )}
              {status === 'ok' &&
                (isImage(certificate.file) ? (
                  <img
                    src={certificate.file}
                    alt={certificate.title}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <iframe
                    src={certificate.file}
                    title={certificate.title}
                    className="h-full w-full border-0"
                  />
                ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
