import { EventTimeline } from '../components/EventTimeline';
import { PageLayout } from '../components/layout/PageLayout';
import { EVENTS } from '../data/events';

export const Events: React.FC = () => (
  <PageLayout title="EVENTS">
    <EventTimeline events={EVENTS} />
  </PageLayout>
);
