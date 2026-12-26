import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CLUB } from '../../data/club';
import { Shell } from '../Shell';
import { LOGO } from './logo';

const BOOT = ['INITIALIZING SEQUENCE...', 'CONNECTING TO HOST...', 'ESTABLISHING LINK...', 'ACCESS GRANTED.'];

export const Hero: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step === BOOT.length - 1) return;
    const timer = setTimeout(() => setStep(step + 1), 450);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <section className="hero">
      <div className="terminal-lines">
        <div aria-hidden="true">&gt; Greetings</div>
        <div aria-hidden="true">&gt; {BOOT[step]}</div>
        <Shell floating />
      </div>

      <div className="center-stage">
        <h1 className="logo-frame">
          <span className="sr-only">Aegis</span>
          <pre className="ascii-title" aria-hidden="true">
            {LOGO}
          </pre>
          <span className="br-tl" />
          <span className="br-tr" />
          <span className="br-bl" />
          <span className="br-br" />
        </h1>
        <p className="hero-tagline">{CLUB.tagline}</p>
        <p className="hero-what">{CLUB.what}</p>
        <div className="action-bar">
          <Link to="/join" className="primary">
            JOIN US
          </Link>
          <Link to="/events">SEE EVENTS</Link>
        </div>
      </div>
    </section>
  );
};
