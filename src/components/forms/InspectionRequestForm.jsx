import { FiCalendar } from 'react-icons/fi';
import Button from '../ui/Button.jsx';
import FormStatus from '../ui/FormStatus.jsx';
import Input from '../ui/Input.jsx';
import Reveal from '../ui/Reveal.jsx';
import Select from '../ui/Select.jsx';
import Textarea from '../ui/Textarea.jsx';
import useForm from '../../hooks/useForm.js';
import { recordWhatsAppClick } from '../../services/analyticsService.js';
import { submitInspectionRequest } from '../../services/leadService.js';
import { buildInspectionMessage, buildWhatsAppUrl } from '../../utils/whatsapp.js';

function InspectionRequestForm({ propertyTitle = '', properties = [] }) {
  const { form, status, setStatus, loading, setLoading, handleChange } = useForm({
    name: '',
    phone: '',
    propertyTitle: propertyTitle || '',
    preferredDate: '',
    notes: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const result = await submitInspectionRequest(form);
      setStatus({ type: 'success', message: result.message });
    } catch {
      setStatus({ type: 'error', message: 'Unable to submit request. Please try WhatsApp.' });
    } finally {
      setLoading(false);
    }
  };

  const propertyOptions = properties.map((p) => ({ value: p.title, label: p.title }));

  return (
    <Reveal as="form" className="inspection-form" onSubmit={handleSubmit} noValidate>
      <Input id="inspect-name" label="Full Name" required autoComplete="name" value={form.name} onChange={handleChange('name')} />
      <Input id="inspect-phone" label="Phone / WhatsApp" type="tel" required autoComplete="tel" value={form.phone} onChange={handleChange('phone')} />
      {propertyOptions.length > 0 ? (
        <Select
          id="inspect-property"
          label="Property"
          value={form.propertyTitle}
          onChange={handleChange('propertyTitle')}
          options={propertyOptions}
          placeholder="Select property"
        />
      ) : (
        <Input id="inspect-property" label="Property" value={form.propertyTitle} onChange={handleChange('propertyTitle')} />
      )}
      <Input id="inspect-date" label="Preferred Date" type="date" required value={form.preferredDate} onChange={handleChange('preferredDate')} />
      <Textarea id="inspect-notes" label="Additional Notes" rows={3} value={form.notes} onChange={handleChange('notes')} />
      <FormStatus status={status} />
      <div className="contact-form__actions">
        <Button type="submit" variant="primary" disabled={loading}>
          <FiCalendar aria-hidden="true" />
          {loading ? 'Submitting...' : 'Request Inspection'}
        </Button>
        <Button
          href={buildWhatsAppUrl(buildInspectionMessage(form))}
          variant="outline"
          target="_blank"
          rel="noreferrer"
          onClick={() => recordWhatsAppClick('inspection_form')}
        >
          WhatsApp Instead
        </Button>
      </div>
    </Reveal>
  );
}

export default InspectionRequestForm;
