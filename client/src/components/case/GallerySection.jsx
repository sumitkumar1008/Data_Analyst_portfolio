import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import api from '../../api';
import Section from './Section';

export function ImageGalleryModal({ title, linkTo, imgs, initialIndex = 0, onClose }) {
  const [current, setCurrent] = useState(initialIndex);
  const trackRef = useRef(null);
  const slideRefs = useRef([]);

  const scrollTo = (i, smooth = true) => {
    const clamped = ((i % imgs.length) + imgs.length) % imgs.length;
    setCurrent(clamped);
    const el = slideRefs.current[clamped];
    if (el) {
      el.scrollIntoView({
        behavior: smooth ? 'smooth' : 'auto',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  useEffect(() => {
    scrollTo(initialIndex, false);
  }, [initialIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') scrollTo(current + 1);
      if (e.key === 'ArrowLeft') scrollTo(current - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, onClose]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    if (next !== current && next >= 0 && next < imgs.length) {
      setCurrent(next);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} images`}
      onClick={onClose}
      className="anim-enter fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="anim-modal flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h3 className="truncate font-display text-sm font-semibold text-ink sm:text-base">
              {title}
            </h3>
            <p className="text-xs text-muted">
              Image {current + 1} of {imgs.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {linkTo && (
              <Link
                to={linkTo}
                onClick={onClose}
                className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-accent hover:border-accent"
              >
                View Case Study &rarr;
              </Link>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
            >
              Close
            </button>
          </div>
        </div>

        {/* Main smooth-scrolling slide track */}
        <div className="relative flex-1 overflow-hidden bg-soft">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex h-[55vh] w-full snap-x snap-mandatory overflow-x-auto scroll-smooth sm:h-[62vh]"
          >
            {imgs.map((img, i) => (
              <div
                key={`${img.url}-${i}`}
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                className="flex h-full w-full shrink-0 snap-center items-center justify-center p-3 sm:p-6"
              >
                <img
                  src={img.url}
                  alt={img.alt || `${title} image ${i + 1}`}
                  className="max-h-full max-w-full rounded-lg object-contain shadow-sm"
                />
              </div>
            ))}
          </div>

          {imgs.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => scrollTo(current - 1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-2 text-sm font-bold text-ink shadow transition-transform hover:scale-105"
              >
                &larr;
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => scrollTo(current + 1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-2 text-sm font-bold text-ink shadow transition-transform hover:scale-105"
              >
                &rarr;
              </button>
            </>
          )}
        </div>

        {/* Thumbnail strip */}
        {imgs.length > 1 && (
          <div className="flex gap-2.5 overflow-x-auto scroll-smooth border-t border-line bg-white px-4 py-3">
            {imgs.map((img, i) => (
              <button
                key={`thumb-${img.url}-${i}`}
                type="button"
                onClick={() => scrollTo(i)}
                aria-label={`Jump to image ${i + 1}`}
                className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                  i === current
                    ? 'scale-105 border-accent shadow-sm'
                    : 'border-line opacity-65 hover:opacity-100'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.alt || `Thumbnail ${i + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export default function GallerySection({ slug, title, heading = 'PROJECT & DASHBOARD GALLERY' }) {
  const [imgs, setImgs] = useState([]);
  const [openIdx, setOpenIdx] = useState(null);

  useEffect(() => {
    let active = true;
    api
      .get(`/projects/${slug}`)
      .then((r) => {
        if (!active || !r.data) return;
        const list = (
          r.data.covers?.length
            ? r.data.covers
            : r.data.cover
            ? [{ url: r.data.cover, alt: r.data.coverAlt }]
            : []
        ).filter((x) => x?.url);
        setImgs(list);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [slug]);

  if (imgs.length === 0) return null;

  return (
    <>
      <Section title={heading}>
        <div className="mt-4 grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 min-[880px]:grid-cols-3">
          {imgs.map((img, i) => (
            <button
              key={`${img.url}-${i}`}
              type="button"
              onClick={() => setOpenIdx(i)}
              className="card-lift group relative overflow-hidden rounded-[12px] border border-[#DDE3EA] bg-soft text-left"
            >
              <img
                src={img.url}
                alt={img.alt || `${title} screenshot ${i + 1}`}
                className="h-44 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-ink/65 px-2.5 py-0.5 text-[10px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                Expand
              </span>
            </button>
          ))}
        </div>
      </Section>

      {openIdx !== null && (
        <ImageGalleryModal
          title={title}
          imgs={imgs}
          initialIndex={openIdx}
          onClose={() => setOpenIdx(null)}
        />
      )}
    </>
  );
}
