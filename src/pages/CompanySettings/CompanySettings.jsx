import { useEffect, useState } from 'react';
import { FiSave } from 'react-icons/fi';
import ImageUpload from '../../components/common/ImageUpload.jsx';
import Input from '../../components/ui/Input.jsx';
import Textarea from '../../components/ui/Textarea.jsx';
import Button from '../../components/ui/Button.jsx';
import FormStatus from '../../components/ui/FormStatus.jsx';
import LoadingSpinner from '../../components/ui/LoadingSpinner.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import { getCompanySettings, updateCompanySettings } from '../../services/companyService.js';

function CompanySettings() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    getCompanySettings().then(setSettings).finally(() => setLoading(false));
  }, []);

  const handleChange = (field) => (event) => {
    setSettings((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleNumberChange = (field) => (event) => {
    setSettings((prev) => ({ ...prev, [field]: Number(event.target.value) || 0 }));
  };

  const handleSocialChange = (field) => (event) => {
    setSettings((prev) => ({
      ...prev,
      social: {
        ...(prev.social || {}),
        [field]: event.target.value,
      },
    }));
  };

  const handleValuesChange = (event) => {
    setSettings((prev) => ({
      ...prev,
      values: event.target.value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    }));
  };

  const handleLogoChange = (logo) => {
    setSettings((prev) => ({ ...prev, logo }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setStatus({ type: '', message: '' });
    try {
      await updateCompanySettings(settings);
      setStatus({ type: 'success', message: 'Settings saved successfully.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading settings..." />;

  return (
    <div className="dashboard-page">
      <Reveal as="section" className="dashboard-panel">
        <h2>Company Settings</h2>
        <form className="settings-form" onSubmit={handleSubmit}>
          <div className="property-form__grid">
            <Input id="cs-name" label="Company Name" value={settings.name} onChange={handleChange('name')} />
            <Input id="cs-tagline" label="Tagline" value={settings.tagline} onChange={handleChange('tagline')} />
            <Input id="cs-registration" label="CAC Registration" value={settings.registration} onChange={handleChange('registration')} />
            <Input id="cs-phone" label="Phone" type="tel" autoComplete="tel" value={settings.phone} onChange={handleChange('phone')} />
            <Input id="cs-email" label="Email" type="email" autoComplete="email" value={settings.email} onChange={handleChange('email')} />
            <Input id="cs-whatsapp" label="WhatsApp" value={settings.whatsapp} onChange={handleChange('whatsapp')} />
            <Input id="cs-hours" label="Business Hours" value={settings.hours} onChange={handleChange('hours')} />
            <Input id="cs-featured-count" label="Featured Count" type="number" value={settings.featuredCount} onChange={handleNumberChange('featuredCount')} />
            <Input id="cs-notification-email" label="Notification Email" type="email" value={settings.notificationEmail} onChange={handleChange('notificationEmail')} />
          </div>
          <Input id="cs-address" label="Office Address" value={settings.address} onChange={handleChange('address')} />
          <Textarea id="cs-description" label="Company Description" rows={4} value={settings.description} onChange={handleChange('description')} />
          <Textarea id="cs-mission" label="Mission" rows={3} value={settings.mission} onChange={handleChange('mission')} />
          <Textarea id="cs-vision" label="Vision" rows={3} value={settings.vision} onChange={handleChange('vision')} />
          <Textarea
            id="cs-values"
            label="Values"
            rows={2}
            value={(settings.values || []).join(', ')}
            onChange={handleValuesChange}
          />
          <h3 className="property-form__section-title">Social Links</h3>
          <div className="property-form__grid">
            <Input id="cs-facebook" label="Facebook" value={settings.social?.facebook || ''} onChange={handleSocialChange('facebook')} />
            <Input id="cs-instagram" label="Instagram" value={settings.social?.instagram || ''} onChange={handleSocialChange('instagram')} />
            <Input id="cs-linkedin" label="LinkedIn" value={settings.social?.linkedin || ''} onChange={handleSocialChange('linkedin')} />
            <Input id="cs-twitter" label="X / Twitter" value={settings.social?.twitter || ''} onChange={handleSocialChange('twitter')} />
          </div>
          <ImageUpload label="Company Logo" value={settings.logo || ''} onChange={handleLogoChange} multiple={false} />
          <FormStatus status={status} />
          <Button type="submit" variant="primary" disabled={saving}>
            <FiSave aria-hidden="true" />
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </form>
      </Reveal>
    </div>
  );
}

export default CompanySettings;
