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
            <Input id="cs-registration" label="CAC Registration" value={settings.registration} onChange={handleChange('registration')} />
            <Input id="cs-phone" label="Phone" type="tel" autoComplete="tel" value={settings.phone} onChange={handleChange('phone')} />
            <Input id="cs-email" label="Email" type="email" autoComplete="email" value={settings.email} onChange={handleChange('email')} />
            <Input id="cs-whatsapp" label="WhatsApp" value={settings.whatsapp} onChange={handleChange('whatsapp')} />
            <Input id="cs-hours" label="Business Hours" value={settings.hours} onChange={handleChange('hours')} />
          </div>
          <Input id="cs-address" label="Office Address" value={settings.address} onChange={handleChange('address')} />
          <Textarea id="cs-description" label="Company Description" rows={4} value={settings.description} onChange={handleChange('description')} />
          <Textarea id="cs-mission" label="Mission" rows={3} value={settings.mission} onChange={handleChange('mission')} />
          <ImageUpload label="Company Logo (UI only)" hint="Backend integration pending" />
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
