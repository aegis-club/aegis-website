import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMousePosition } from '../../hooks/useMousePosition';
import { FLAG_COUNT, useFlagCount } from '../../lib/flags';

export const StatusBoard: React.FC = () => {
  const [now, setNow] = useState(() => new Date());
  const { x, y } = useMousePosition();
  const flags = useFlagCount();

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="status-block">
      <span className="status-corner-tl" />
      <span className="status-corner-tr" />
      <span className="status-corner-bl" />
      <span className="status-corner-br" />

      <div className="row" aria-hidden="true">
        <span>X:{String(x).padStart(4, '0')}</span>
        <span>Y:{String(y).padStart(4, '0')}</span>
      </div>
      <div className="row">
        <Link to="/join#flags" className={flags ? 'flags-found' : undefined}>
          FLAGS :: {flags}/{FLAG_COUNT}
        </Link>
      </div>
      <div className="row" aria-hidden="true">
        <span>{now.toLocaleTimeString('en-GB')}</span>
        <span>{now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' })}</span>
      </div>
    </div>
  );
};
