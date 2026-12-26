import { useEffect, useState } from 'react';

const NOISE = '#$%&*+=<>/\\01';
const STEP_MS = 30;

/** Text that resolves from noise, left to right. Screen readers get the plain text. */
export const Decrypt: React.FC<{ text: string }> = ({ text }) => {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let solved = 0;
    const timer = setInterval(() => {
      solved += Math.max(0.5, text.length / 24);
      setShown(
        [...text]
          .map((char, i) => (i < solved || char === ' ' ? char : NOISE[Math.floor(Math.random() * NOISE.length)]))
          .join(''),
      );
      if (solved >= text.length) clearInterval(timer);
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </>
  );
};
