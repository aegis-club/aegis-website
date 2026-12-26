import { PageLayout } from '../components/layout/PageLayout';

export const Vault: React.FC = () => (
  <PageLayout title="VAULT" intro="You read robots.txt. Good habit.">
    <pre className="vault">{`00000000  61 65 67 69 73 7b 72 6f 62 6f 74 73 5f
0000000d  74 78 74 5f 69 73 5f 61 5f 6d 61 70 7d`}</pre>
  </PageLayout>
);
