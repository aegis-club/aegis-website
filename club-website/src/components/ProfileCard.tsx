import { useState } from 'react';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import type { Member } from '../data/members';
import { photo } from '../lib/cloudinary';

const LINKS = [
  { key: 'linkedin', name: 'LinkedIn', Icon: Linkedin },
  { key: 'github', name: 'GitHub', Icon: Github },
  { key: 'instagram', name: 'Instagram', Icon: Instagram },
  { key: 'email', name: 'Email', Icon: Mail },
] as const;

export const ProfileCard: React.FC<{ member: Member }> = ({ member }) => {
  const [flipped, setFlipped] = useState(false);
  const { name, role, year, image, bio, links } = member;
  const yearLabel = year && (year === 'Alumni' ? 'Alumni' : `${year} year`);

  return (
    <article className={flipped ? 'profile flipped' : 'profile'}>
      <div className="profile-inner">
        <div className="profile-face" inert={flipped}>
          <div className="profile-photo">
            {image ? (
              <img src={photo(image, 'c_fill,g_face,w_440,h_440')} alt="" width={440} height={440} loading="lazy" />
            ) : (
              <span aria-hidden="true">{name.charAt(0)}</span>
            )}
          </div>
          <h3>{name}</h3>
          <p className="profile-role">{[role, yearLabel].filter(Boolean).join(', ')}</p>
          <div className="profile-actions">
            {LINKS.map(({ key, name: site, Icon }) => {
              const value = links?.[key];
              if (!value) return null;
              return (
                <a
                  key={key}
                  href={key === 'email' ? `mailto:${value}` : value}
                  target={key === 'email' ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={`${name}: ${site}`}
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              );
            })}
            {bio && (
              <button type="button" className="text-button" aria-label={`Read ${name}'s bio`} onClick={() => setFlipped(true)}>
                [Bio]
              </button>
            )}
          </div>
        </div>

        {bio && (
          <div className="profile-face profile-back" inert={!flipped}>
            <h3>{name}</h3>
            <p className="profile-bio">{bio}</p>
            <button type="button" className="text-button" onClick={() => setFlipped(false)}>
              [Back]
            </button>
          </div>
        )}
      </div>
    </article>
  );
};
