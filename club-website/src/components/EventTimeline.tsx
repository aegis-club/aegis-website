import { Link } from 'react-router-dom';
import { isUpcoming, type ClubEvent } from '../data/events';

export const EventTimeline: React.FC<{ events: ClubEvent[] }> = ({ events }) => (
  <ol className="timeline">
    {events.map((event) => (
      <li key={event.slug} className={isUpcoming(event) ? 'upcoming' : undefined}>
        <Link to={`/events/${event.slug}`}>
          <span className="timeline-date">
            {event.when}
            {isUpcoming(event) && ' (next up)'}
          </span>
          <h2>{event.title}</h2>
          <span className="timeline-kind">{[event.kind, event.duration].filter(Boolean).join(', ')}</span>
          <p>{event.summary}</p>
        </Link>
      </li>
    ))}
  </ol>
);
