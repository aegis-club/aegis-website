import { Link, useLocation } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { Shell } from '../components/Shell';

export const NotFound: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <PageLayout title="NOT FOUND" intro={`There is no page at ${pathname}. Search for what you wanted, or go home.`}>
      <Shell />
      <div className="action-bar">
        <Link to="/" className="primary">
          GO HOME
        </Link>
        <Link to="/events">SEE EVENTS</Link>
      </div>
    </PageLayout>
  );
};
