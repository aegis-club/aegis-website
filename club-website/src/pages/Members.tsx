import { useSearchParams } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { ProfileCard } from '../components/ProfileCard';
import { MEMBERS, TEAMS, type Member } from '../data/members';

const searchText = (m: Member) =>
  [m.name, m.role, m.team, m.year && (m.year === 'Alumni' ? 'alumni' : `${m.year} year`)].join(' ').toLowerCase();

export const Members: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const team = TEAMS.find((t) => t === params.get('team'));

  const update = (key: string, value: string) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = MEMBERS.filter((m) => words.every((word) => searchText(m).includes(word)));
  const groups = TEAMS.filter((t) => !team || t === team)
    .map((t) => ({ team: t, members: found.filter((m) => m.team === t) }))
    .filter((group) => group.members.length > 0);

  return (
    <PageLayout title="MEMBERS">
      <div className="filters" role="search">
        <label className="search-field">
          <span aria-hidden="true">&gt;</span>
          <input
            type="search"
            aria-label="Search members"
            placeholder="name, role, or 3rd year"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => update('q', e.target.value)}
          />
        </label>
        <div className="chips" role="group" aria-label="Filter by team">
          <button type="button" aria-pressed={!team} onClick={() => update('team', '')}>
            All
          </button>
          {TEAMS.map((t) => (
            <button key={t} type="button" aria-pressed={t === team} onClick={() => update('team', t)}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {groups.reduce((total, group) => total + group.members.length, 0)} profiles shown
      </p>

      {groups.map((group) => (
        <section key={group.team} className="member-group">
          <h2>{group.team}</h2>
          <div className="profile-grid">
            {group.members.map((member) => (
              <ProfileCard key={member.name} member={member} />
            ))}
          </div>
        </section>
      ))}

      {groups.length === 0 && (
        <div className="empty">
          <p>No member matches this search{team && ` in ${team}`}.</p>
          <button type="button" className="text-button" onClick={() => setParams({}, { replace: true })}>
            [Show everyone]
          </button>
        </div>
      )}
    </PageLayout>
  );
};
