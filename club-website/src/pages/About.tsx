import { Link } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { CLUB } from '../data/club';
import { ALBUMS } from '../data/gallery';
import { photo } from '../lib/cloudinary';

const TEAM_PHOTO = ALBUMS.find((album) => album.slug === 'decipher')?.photos[6];

export const About: React.FC = () => (
  <PageLayout title="ABOUT US" intro={CLUB.what}>
    <div className="prose">
      <p>
        Aegis is where curiosity meets action. We believe real learning doesn’t happen in isolation or through theory
        alone. Instead, it happens by building, breaking, and competing. Through hackathons, CTFs, and hands-on
        challenges, we push ourselves to think deeper, move faster, and perform under pressure.
      </p>
      {TEAM_PHOTO && (
        <figure className="framed">
          <img src={photo(TEAM_PHOTO.src, 'c_limit,w_1200')} alt={TEAM_PHOTO.alt} loading="lazy" />
          <figcaption>Decipher, July 2024</figcaption>
        </figure>
      )}
      <p>
        At Aegis, problems are meant to be solved, not observed. We collaborate, experiment, fail, iterate, and return
        stronger, turning curiosity into capability and capability into results.
      </p>
      <p>What defines Aegis is execution. We show up, we compete, and we deliver.</p>
    </div>
    <div className="action-bar">
      <Link to="/join" className="primary">
        JOIN US
      </Link>
      <Link to="/members">MEET THE MEMBERS</Link>
    </div>
  </PageLayout>
);
