import { useEffect, useRef, useState } from 'react';
import type { Photo } from '../data/gallery';
import { photo } from '../lib/cloudinary';

export interface CaptionedPhoto extends Photo {
  event: string;
}

const Lightbox: React.FC<{
  photos: CaptionedPhoto[];
  index: number;
  onMove: (index: number) => void;
  onClose: () => void;
}> = ({ photos, index, onMove, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const current = photos[index];
  const step = (by: number) => onMove((index + by + photos.length) % photos.length);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={`${current.event} photos`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      onTouchStart={(e) => {
        touchStart.current =
          e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
      }}
    >
      <figure>
        <img key={current.src} src={photo(current.src, 'c_limit,w_1600,h_1600')} alt={current.alt} />
        <figcaption aria-live="polite">
          <span>
            {current.event}: {current.alt}
          </span>
          <span className="lightbox-count">
            {index + 1}/{photos.length}
          </span>
        </figcaption>
      </figure>
      <div className="lightbox-controls">
        <button type="button" className="text-button" onClick={() => step(-1)}>
          [Previous]
        </button>
        <button type="button" className="text-button" onClick={() => step(1)}>
          [Next]
        </button>
        <button type="button" className="text-button" onClick={onClose}>
          [Close]
        </button>
      </div>
    </dialog>
  );
};

export const Gallery: React.FC<{ photos: CaptionedPhoto[] }> = ({ photos }) => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className="photo-grid">
        {photos.map((item, i) => (
          <li key={item.src}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${item.alt}`}>
              <img src={photo(item.src, 'c_fill,g_auto,w_480,h_360', 'q_auto:eco')} alt="" width={480} height={360} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && photos[open] && (
        <Lightbox photos={photos} index={open} onMove={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  );
};
