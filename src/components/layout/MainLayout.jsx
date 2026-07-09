import { Outlet } from 'react-router-dom';
import Footer from './Footer.jsx';
import Navbar from './Navbar.jsx';
import FloatingWhatsApp from '../common/FloatingWhatsApp.jsx';
import SkipLink from '../common/SkipLink.jsx';

function MainLayout() {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default MainLayout;
