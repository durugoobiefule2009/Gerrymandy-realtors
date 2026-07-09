import UtilityPage from '../../components/ui/UtilityPage.jsx';
import { ROUTES } from '../../constants/routes.js';

function NotFound() {
  return (
    <UtilityPage
      code="404"
      title="Page Not Found"
      description="The page you are looking for does not exist or has been moved."
      actions={[
        { label: 'Back to Home', to: ROUTES.HOME, variant: 'primary' },
        { label: 'Browse Properties', to: ROUTES.PROPERTIES, variant: 'outline' },
      ]}
    />
  );
}

export default NotFound;
