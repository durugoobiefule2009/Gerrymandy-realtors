import UtilityPage from '../../components/ui/UtilityPage.jsx';
import SEO from '../../components/seo/SEO.jsx';
import { ROUTES } from '../../constants/routes.js';

function Unauthorized() {
  return (
    <>
      <SEO title="Unauthorized" robots="noindex, nofollow" />
      <UtilityPage
        code="403"
        title="Unauthorized Access"
        description="You do not have permission to view this page. Please sign in with an authorized account."
        actions={[
          { label: 'Sign In', to: ROUTES.LOGIN, variant: 'primary' },
          { label: 'Back to Home', to: ROUTES.HOME, variant: 'outline' },
        ]}
      />
    </>
  );
}

export default Unauthorized;
