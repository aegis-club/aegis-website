import { CLUB } from '../../data/club';

export const Footer: React.FC = () => (
  <footer className="site-footer">
    <p>
      Aegis, Department of Cyber Security, DSCE.
      <br />
      <a href={CLUB.map} target="_blank" rel="noreferrer">
        {CLUB.address}
      </a>
    </p>
    <ul>
      <li>
        <a href={`mailto:${CLUB.email}`}>Email</a>
      </li>
      <li>
        <a href={CLUB.instagram} target="_blank" rel="noreferrer">
          Instagram
        </a>
      </li>
      <li>
        <a href={CLUB.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </li>
    </ul>
  </footer>
);
