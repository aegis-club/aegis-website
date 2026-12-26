import { Decrypt } from '../Decrypt';

interface PageLayoutProps {
  title: string;
  intro?: React.ReactNode;
  /** Sits above the title, for a link back to the parent page. */
  back?: React.ReactNode;
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ title, intro, back, children }) => (
  <div className="page">
    {/* React 19 moves this into <head>. */}
    <title>{`${title} | AEGIS`}</title>
    {back}
    <h1 className="page-title">
      <Decrypt key={title} text={title} />
    </h1>
    {intro && <p className="page-intro">{intro}</p>}
    {children}
  </div>
);
