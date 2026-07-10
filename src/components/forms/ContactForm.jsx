import { useState } from 'react';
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
import { required, runValidators, validateEmail, validatePhone } from '../../utils/validation.js';

const initialState = { name: '', email: '', phone: '', subject: '', message: '' };
const subjects = ['General Inquiry', 'Property Viewing', 'Investment Advisory', 'Documentation', 'Other'];

function ContactForm() {
  const { form, status, setStatus, loading, setLoading, handleChange, reset } = useForm(initialState);
  const [errors, setErrors] = useState({});

  const validate = () =>
    runValidators({
      name: () => required(form.name, 'Full name'),
      email: () => validateEmail(form.email),
      phone: () => validatePhone(form.phone),
      subject: () => required(form.subject, 'Subject'),
      message: () => required(form.message, 'Message'),
    });

  const handleFieldChange = (field) => (event) => {
    handleChange(field)(event);
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus({ type: 'error', message: 'Please correct the highlighted fields.' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const result = await submitContactForm(form);
      setStatus({ type: 'success', message: result.message });
      reset();
      setErrors({});
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Reveal as="form" className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__grid">
        <Input
          id="contact-name"
          label="Full Name"
          autoComplete="name"
          value={form.name}
          onChange={handleFieldChange('name')}
          error={errors.name}
          aria-invalid={Boolean(errors.name)}
        />
        <Input
          id="contact-email"
          label="Email Address"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleFieldChange('email')}
          error={errors.email}
          aria-invalid={Boolean(errors.email)}
        />
        <Input
          id="contact-phone"
          label="Phone Number"
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={handleFieldChange('phone')}
          error={errors.phone}
          aria-invalid={Boolean(errors.phone)}
        />
        <Select
          id="contact-subject"
          label="Subject"
          value={form.subject}
          onChange={handleFieldChange('subject')}
          options={subjects}
          placeholder="Select subject"
          error={errors.subject}
          aria-invalid={Boolean(errors.subject)}
        />
      </div>
      <Textarea
        id="contact-message"
        label="Message"
        rows={5}
        value={form.message}
        onChange={handleFieldChange('message')}
        error={errors.message}
        aria-invalid={Boolean(errors.message)}
      />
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
