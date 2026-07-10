import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { FiUserPlus } from 'react-icons/fi';
import Input from '../../components/ui/Input.jsx';
import PasswordInput from '../../components/ui/PasswordInput.jsx';
import Button from '../../components/ui/Button.jsx';
import FormStatus from '../../components/ui/FormStatus.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SEO from '../../components/seo/SEO.jsx';
import useForm from '../../hooks/useForm.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { ROUTES } from '../../constants/routes.js';
import {
  required,
  runValidators,
  validateConfirmPassword,
  validateEmail,
  validatePassword,
  validatePhone,
} from '../../utils/validation.js';

const initialState = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

function Register() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { form, status, setStatus, loading, setLoading, handleChange } = useForm(initialState);
  const [errors, setErrors] = useState({});

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  const validate = () =>
    runValidators({
      name: () => required(form.name, 'Full name'),
      email: () => validateEmail(form.email),
      phone: () => validatePhone(form.phone),
      password: () => validatePassword(form.password),
      confirmPassword: () => validateConfirmPassword(form.confirmPassword, form.password),
    });

  const handleFieldChange = (field) => (event) => {
    handleChange(field)(event);
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    setStatus({ type: '', message: '' });
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      // Success: mock user saved to localStorage — redirect to login.
      navigate(ROUTES.LOGIN, {
        replace: true,
        state: { registered: true, email: form.email },
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Registration failed. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <SEO title="Create Account" path={ROUTES.REGISTER} robots="noindex, nofollow" />
      <Reveal className="auth-card">
        <span className="auth-card__icon" aria-hidden="true">
          <FiUserPlus />
        </span>
        <h1>Create Admin Account</h1>
        <p>Register to access the admin dashboard and manage properties, leads, and settings.</p>
        <form onSubmit={handleSubmit} aria-label="Registration form" noValidate>
          <Input
            id="register-name"
            label="Full Name"
            autoComplete="name"
            value={form.name}
            onChange={handleFieldChange('name')}
            error={errors.name}
            aria-invalid={Boolean(errors.name)}
          />
          <Input
            id="register-email"
            label="Email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleFieldChange('email')}
            error={errors.email}
            aria-invalid={Boolean(errors.email)}
          />
          <Input
            id="register-phone"
            label="Phone Number"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleFieldChange('phone')}
            error={errors.phone}
            aria-invalid={Boolean(errors.phone)}
          />
          <PasswordInput
            id="register-password"
            label="Password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleFieldChange('password')}
            error={errors.password}
            aria-invalid={Boolean(errors.password)}
          />
          <PasswordInput
            id="register-confirm-password"
            label="Confirm Password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleFieldChange('confirmPassword')}
            error={errors.confirmPassword}
            aria-invalid={Boolean(errors.confirmPassword)}
          />
          <FormStatus status={status} />
          <Button type="submit" variant="primary" className="auth-card__submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>
        <p className="auth-card__switch">
          Already have an account? <Link to={ROUTES.LOGIN}>Sign in</Link>
        </p>
        <Button to={ROUTES.HOME} variant="outline">
          Back to Website
        </Button>
      </Reveal>
    </div>
  );
}

export default Register;
