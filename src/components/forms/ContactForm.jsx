import { FiSend } from 'react-icons/fi';
import Button from '../ui/Button.jsx';
import FormStatus from '../ui/FormStatus.jsx';
import Input from '../ui/Input.jsx';
import Reveal from '../ui/Reveal.jsx';
import Select from '../ui/Select.jsx';
import Textarea from '../ui/Textarea.jsx';
import useForm from '../../hooks/useForm.js';
import { recordWhatsAppClick } from '../../services/analyticsService.js';
import { submitContactForm } from '../../services/leadService.js';
import { buildContactMessage, buildWhatsAppUrl } from '../../utils/whatsapp.js';

const initialState = { name: '', email: '', phone: '', subject: '', message: '' };
const subjects = ['General Inquiry', 'Property Viewing', 'Investment Advisory', 'Documentation', 'Other'];

function ContactForm() {
  const { form, status, setStatus, loading, setLoading, handleChange, reset } = useForm(initialState);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const result = await submitContactForm(form);
      setStatus({ type: 'success', message: result.message });
      reset();
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Reveal as="form" className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__grid">
        <Input id="contact-name" label="Full Name" required autoComplete="name" value={form.name} onChange={handleChange('name')} />
        <Input id="contact-email" label="Email Address" type="email" required autoComplete="email" value={form.email} onChange={handleChange('email')} />
        <Input id="contact-phone" label="Phone Number" type="tel" required autoComplete="tel" value={form.phone} onChange={handleChange('phone')} />
        <Select id="contact-subject" label="Subject" required value={form.subject} onChange={handleChange('subject')} options={subjects} placeholder="Select subject" />
      </div>
      <Textarea id="contact-message" label="Message" rows={5} required value={form.message} onChange={handleChange('message')} />
      <FormStatus status={status} />
      <div className="contact-form__actions">
        <Button type="submit" variant="primary" disabled={loading}>
          <FiSend aria-hidden="true" />
          {loading ? 'Sending...' : 'Send Message'}
        </Button>
        <Button
          href={buildWhatsAppUrl(buildContactMessage(form))}
          variant="outline"
          target="_blank"
          rel="noreferrer"
          onClick={() => recordWhatsAppClick('contact_form')}
        >
          Send via WhatsApp
        </Button>
      </div>
    </Reveal>
  );
}

export default ContactForm;
