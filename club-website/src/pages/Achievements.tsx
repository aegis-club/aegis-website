import { PageLayout } from '../components/layout/PageLayout';
import { ACHIEVEMENTS } from '../data/achievements';
import { photo } from '../lib/cloudinary';

export const Achievements: React.FC = () => (
  <PageLayout title="ACHIEVEMENTS">
    <div className="win-entries">
      {ACHIEVEMENTS.map((win) => (
        <article key={win.title}>
          <div className="framed">
            <img src={photo(win.image, 'c_fill,g_auto,w_800,h_600')} alt={win.imageAlt} width={800} height={600} loading="lazy" />
          </div>
          <div>
            <p className="win-rank">{win.rank}</p>
            <h2>{win.title}</h2>
            <p className="win-when">{win.when}</p>
            <p>{win.about}</p>
            <p className="win-people">{win.people.join(', ')}</p>
          </div>
        </article>
      ))}
    </div>
  </PageLayout>
);
