import { Link } from 'react-router-dom';
import { Hero } from '../components/hero/Hero';
import { ACHIEVEMENTS } from '../data/achievements';
import { EVENTS, isUpcoming } from '../data/events';
import { ALBUMS } from '../data/gallery';
import { photo } from '../lib/cloudinary';

const STRIP = [
  { album: 'sandbox-v1', index: 0 },
  { album: 'decipher', index: 6 },
  { album: 'sandbox-v1', index: 6 },
  { album: 'glitchcraft-2025', index: 11 },
].flatMap(({ album, index }) => {
  const match = ALBUMS.find((a) => a.slug === album);
  const item = match?.photos[index];
  return match && item ? [{ ...item, slug: match.slug, event: match.name }] : [];
});

export const Home: React.FC = () => {
  const next = EVENTS.filter(isUpcoming).at(-1);
  const featured = next ?? EVENTS[0];

  return (
    <>
      <title>AEGIS</title>
      <Hero />

      <section className="home-section home-next">
        <h2>{next ? 'Next up' : 'Latest event'}</h2>
        <Link to={`/events/${featured.slug}`} className="feature">
          <span className="feature-title">{featured.title}</span>
          <span className="feature-when">{[featured.when, featured.duration].filter(Boolean).join(', ')}</span>
          <span className="feature-about">{featured.summary}</span>
        </Link>
      </section>

      <section className="home-section">
        <h2>Recent wins</h2>
        <ul className="win-list">
          {ACHIEVEMENTS.slice(0, 4).map((win) => (
            <li key={win.title}>
              <span className="win-rank">{win.rank}</span>
              <span>{win.title}</span>
            </li>
          ))}
        </ul>
        <Link to="/achievements" className="more-link">
          All achievements
        </Link>
      </section>

      <section className="home-section">
        <h2>From the floor</h2>
        <ul className="photo-strip">
          {STRIP.map((item) => (
            <li key={item.src}>
              <Link to={`/gallery?event=${item.slug}`}>
                <img src={photo(item.src, 'c_fill,g_auto,w_560,h_420')} alt={item.alt} width={560} height={420} loading="lazy" />
                <span>{item.event}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};
