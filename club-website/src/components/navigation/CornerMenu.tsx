import { NavLink } from 'react-router-dom';
import { PAGES } from '../../data/club';

export const CornerMenu: React.FC<{ onNavigate?: () => void }> = ({ onNavigate }) => (
  <nav className="corner-menu" aria-label="Main">
    <span className="menu-corner-tl" />
    <span className="menu-corner-tr" />
    <span className="menu-corner-bl" />
    <span className="menu-corner-br" />

    <ul>
      {PAGES.map((page) => (
        <li key={page.to}>
          <NavLink to={page.to} end={page.to === '/'} onClick={onNavigate}>
            {page.label}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);
