import { FiCalendar } from 'react-icons/fi';
import Button from '../ui/Button.jsx';
import WhatsAppPropertyButton from './WhatsAppPropertyButton.jsx';

function PropertyActions({ property, onInspect }) {
  return (
    <div className="property-actions">
      <WhatsAppPropertyButton property={property} />
      <Button variant="outline" onClick={onInspect}>
        <FiCalendar aria-hidden="true" />
        Request Inspection
      </Button>
    </div>
  );
}

export default PropertyActions;
