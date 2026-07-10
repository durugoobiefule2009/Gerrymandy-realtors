import { AuthProvider } from './context/AuthContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import ScrollToTop from './components/common/ScrollToTop.jsx';
import SEO from './components/seo/SEO.jsx';
import OrganizationJsonLd from './components/seo/OrganizationJsonLd.jsx';

function App() {
  return (
    <AuthProvider>
      {/* Global scroll reset on every route change */}
      <ScrollToTop />
      {/* Site-wide default metadata + Organization/Website structured data.
          Individual pages override the title/description via their own <SEO />. */}
      <SEO />
      <OrganizationJsonLd />
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
