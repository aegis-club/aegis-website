import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { About } from './pages/About';
import { Achievements } from './pages/Achievements';
import { EventPage } from './pages/EventPage';
import { Events } from './pages/Events';
import { GalleryPage } from './pages/GalleryPage';
import { Home } from './pages/Home';
import { Join } from './pages/Join';
import { Members } from './pages/Members';
import { NotFound } from './pages/NotFound';
import { Vault } from './pages/Vault';

function App() {
  return (
    // Apply URL changes at once. The member search box reads its text from the URL,
    // and deferred updates drop characters when someone types fast.
    <Router unstable_useTransitions={false}>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/members" element={<Members />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:slug" element={<EventPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/join" element={<Join />} />
          <Route path="/vault" element={<Vault />} />

          {/* Older links, from this site and from the current aegisclub.site */}
          <Route path="/members/faculty" element={<Navigate to="/members?team=Faculty" replace />} />
          <Route path="/members/2nd-year" element={<Navigate to="/members?q=2nd+year" replace />} />
          <Route path="/members/3rd-year" element={<Navigate to="/members?q=3rd+year" replace />} />
          <Route path="/members/4th-year" element={<Navigate to="/members?q=4th+year" replace />} />
          <Route path="/contact" element={<Navigate to="/join" replace />} />
          <Route path="/sandbox" element={<Navigate to="/events/sandbox-v1" replace />} />
          <Route path="/events/sandbox" element={<Navigate to="/events/sandbox-v1" replace />} />
          <Route path="/glitchcraft" element={<Navigate to="/events/glitchcraft-2025" replace />} />
          <Route path="/events/glitchcraft" element={<Navigate to="/events/glitchcraft-2025" replace />} />
          <Route path="/glitchcraft-2.0" element={<Navigate to="/events/glitchcraft-2" replace />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;
