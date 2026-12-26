import { Link, useSearchParams } from 'react-router-dom';
import { Gallery } from '../components/Gallery';
import { PageLayout } from '../components/layout/PageLayout';
import { ALBUMS } from '../data/gallery';

export const GalleryPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const selected = ALBUMS.find((album) => album.slug === params.get('event'));
  const photos = (selected ? [selected] : ALBUMS).flatMap((album) =>
    album.photos.map((item) => ({ ...item, event: album.name })),
  );

  return (
    <PageLayout title="GALLERY">
      <div className="filters">
        <div className="chips" role="group" aria-label="Filter by event">
          <button type="button" aria-pressed={!selected} onClick={() => setParams({}, { replace: true })}>
            All
          </button>
          {ALBUMS.map((album) => (
            <button
              key={album.slug}
              type="button"
              aria-pressed={album === selected}
              onClick={() => setParams({ event: album.slug }, { replace: true })}
            >
              {album.name}
            </button>
          ))}
        </div>
        {selected && (
          <Link to={`/events/${selected.slug}`} className="more-link">
            About {selected.name}
          </Link>
        )}
      </div>
      <Gallery key={selected?.slug ?? 'all'} photos={photos} />
    </PageLayout>
  );
};
