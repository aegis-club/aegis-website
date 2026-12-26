import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { CLUB } from '../data/club';
import { MEMBERS, TEAMS } from '../data/members';
import { FLAG_COUNT, useFlagCount } from '../lib/flags';

const LEADS = TEAMS.map((team) => ({
  team,
  leads: MEMBERS.filter((m) => m.team === team && (m.role === 'Lead' || m.role === 'Co-Lead')),
})).filter((group) => group.leads.length > 0);

const MAIL = `mailto:${CLUB.email}?subject=${encodeURIComponent('Joining Aegis')}&body=${encodeURIComponent(
  'Name:\nYear and department:\nTeam I am interested in:\nWhat I want to build, break, or learn:\n',
)}`;

export const Join: React.FC = () => {
  const [copied, setCopied] = useState<'yes' | 'failed' | null>(null);
  const flags = useFlagCount();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CLUB.email);
      setCopied('yes');
    } catch {
      setCopied('failed');
    }
  };

  return (
    <PageLayout title="JOIN US" intro="Write to us, or talk to the person who leads the team you like.">
      <div className="action-bar">
        <a href={MAIL} className="primary">
          EMAIL AEGIS
        </a>
        <button type="button" onClick={() => void copy()}>
          {copied === 'yes' ? 'COPIED' : 'COPY ADDRESS'}
        </button>
      </div>
      <p className="join-email" role="status">
        {copied === 'failed' ? `Copying is blocked here. Select the address: ${CLUB.email}` : CLUB.email}
      </p>

      <section className="event-section">
        <h2>Talk to a lead</h2>
        <dl className="facts">
          {LEADS.map(({ team, leads }) => (
            <div key={team}>
              <dt>{team}</dt>
              <dd>
                {leads.map((lead, i) => (
                  <span key={lead.name}>
                    {i > 0 && ', '}
                    <Link to={`/members?team=${team}&q=${encodeURIComponent(lead.name)}`}>{lead.name}</Link>
                  </span>
                ))}
              </dd>
            </div>
          ))}
          <div>
            <dt>Faculty</dt>
            <dd>
              <Link to="/members?q=Deepthi">Dr. Deepthi VS</Link>
            </dd>
          </div>
          <div>
            <dt>Find us</dt>
            <dd>
              <a href={CLUB.map} target="_blank" rel="noreferrer">
                {CLUB.address}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="event-section" id="flags">
        <h2>Warm up first</h2>
        <div className="prose">
          <p>
            This site hides {FLAG_COUNT} flags in the format <code>aegis{'{...}'}</code>. You have found {flags}. Open the
            terminal and type <code>flag</code> with each one you find.
          </p>
          <ol className="hints">
            <li>Browsers show you the page. Developers read what built it.</li>
            <li>The terminal lists files. Some files start with a dot.</li>
            <li>Crawlers get told where not to look.</li>
          </ol>
        </div>
      </section>
    </PageLayout>
  );
};
