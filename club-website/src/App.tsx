import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { StatusBoard } from './components/widgets/StatusBoard';
import { CornerMenu } from './components/navigation/CornerMenu';
import { Hero } from './components/hero/Hero';
import { About, Members, Achievements, Events, GalleryPage } from './pages/Pages';
import { Faculty, SecondYear, ThirdYear, FourthYear } from './pages/members/SubPages';
import { useMobileMenu } from './hooks/useMobileMenu';

function AppContent() {
  useMobileMenu();

  return (
    <AppLayout>
      <div className="corner-tr">
        <StatusBoard />
        <CornerMenu />
      </div>

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/members" element={<Members />} />
        <Route path="/members/faculty" element={<Faculty />} />
        <Route path="/members/2nd-year" element={<SecondYear />} />
        <Route path="/members/3rd-year" element={<ThirdYear />} />
        <Route path="/members/4th-year" element={<FourthYear />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<GalleryPage />} />
      </Routes>
    </AppLayout>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
