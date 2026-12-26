import { Link, useParams } from 'react-router-dom';
import { Gallery } from '../components/Gallery';
import { PageLayout } from '../components/layout/PageLayout';
import { EVENTS } from '../data/events';
import { ALBUMS } from '../data/gallery';
import { photo } from '../lib/cloudinary';
import { NotFound } from './NotFound';

export const EventPage: React.FC = () => {
  const { slug } = useParams();
  const index = EVENTS.findIndex((e) => e.slug === slug);
  const event = EVENTS[index];
  if (!event) return <NotFound />;

  const album = ALBUMS.find((a) => a.slug === event.slug);
  const newer = EVENTS[index - 1];
  const older = EVENTS[index + 1];

  return (
    <PageLayout
      title={event.title.toUpperCase()}
      intro={event.summary}
      back={
        <Link to="/events" className="back-link">
          [&lt; All events]
        </Link>
      }
    >
      <div className={event.poster ? 'event-top with-poster' : 'event-top'}>
        <dl className="facts">
          <div>
            <dt>When</dt>
            <dd>{event.when}</dd>
          </div>
          {event.duration && (
            <div>
              <dt>Length</dt>
              <dd>{event.duration}</dd>
            </div>
          )}
          <div>
            <dt>Where</dt>
            <dd>DSCE, Bengaluru</dd>
          </div>
          {event.facts?.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          <div>
            <dt>Themes</dt>
            <dd>{event.topics.join(', ')}</dd>
          </div>
        </dl>
        {event.poster && (
          <div className="framed poster">
            <img src={photo(event.poster, 'c_limit,w_900')} alt={`${event.title} poster`} />
          </div>
        )}
      </div>

      {event.link && (
        <div className="action-bar">
          <a href={event.link.href} target="_blank" rel="noreferrer" className="primary">
            {event.link.label}
          </a>
        </div>
      )}

      {event.results && (
        <section className="event-section">
          <h2>Results</h2>
          <ol className="result-list">
            {event.results.map((result) => (
              <li key={result.project}>
                <span className="win-rank">{result.place}</span>
                <div>
                  <h3>
                    {result.project} by {result.team}
                  </h3>
                  <p>{result.about}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {event.lineup && (
        <section className="event-section">
          <h2>Contests</h2>
          <dl className="lineup">
            {event.lineup.map((contest) => (
              <div key={contest.title}>
                <dt>{contest.title}</dt>
                <dd>{contest.about}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {album && (
        <section className="event-section">
          <h2>Photos</h2>
          <Gallery key={album.slug} photos={album.photos.map((p) => ({ ...p, event: album.name }))} />
        </section>
      )}

      <nav className="pager" aria-label="More events">
        {newer && <Link to={`/events/${newer.slug}`}>&lt; {newer.title}</Link>}
        {older && (
          <Link to={`/events/${older.slug}`} className="pager-older">
            {older.title} &gt;
          </Link>
        )}
      </nav>
    </PageLayout>
  );
};
