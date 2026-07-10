import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { FiLock } from 'react-icons/fi';
import Input from '../../components/ui/Input.jsx';
import PasswordInput from '../../components/ui/PasswordInput.jsx';
import Button from '../../components/ui/Button.jsx';
import FormStatus from '../../components/ui/FormStatus.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SEO from '../../components/seo/SEO.jsx';
import useForm from '../../hooks/useForm.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { ROUTES } from '../../constants/routes.js';
import { runValidators, validateEmail } from '../../utils/validation.js';

const initialState = { email: '', password: '' };

function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const registeredEmail = location.state?.registered ? location.state.email : '';
  const { form, status, setStatus, loading, setLoading, handleChange } = useForm({
    ...initialState,
    email: registeredEmail || '',
  });
  const [errors, setErrors] = useState({});

  if (isAuthenticated) {
    return <Navigate to={location.state?.from?.pathname || ROUTES.DASHBOARD} replace />;
  }

  const validate = () =>
    runValidators({
      email: () => validateEmail(form.email),
      password: () => (form.password ? '' : 'Password is required.'),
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
      await login(form);
      navigate(location.state?.from?.pathname || ROUTES.DASHBOARD, { replace: true });
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Invalid email or password' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <SEO title="Admin Login" path={ROUTES.LOGIN} robots="noindex, nofollow" />
      <Reveal className="auth-card">
        <span className="auth-card__icon" aria-hidden="true">
          <FiLock />
        </span>
        <h1>Admin Login</h1>
        <p>Sign in to manage properties and company settings.</p>
        {registeredEmail && (
          <p className="form-status form-status--success" role="status">
            Account created successfully. Please sign in.
          </p>
        )}
        <form onSubmit={handleSubmit} aria-label="Admin login form" noValidate>
          <Input
            id="login-email"
            label="Email"
            type="email"
            autoComplete="username"
            value={form.email}
            onChange={handleFieldChange('email')}
            error={errors.email}
            aria-invalid={Boolean(errors.email)}
          />
          <PasswordInput
            id="login-password"
            label="Password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleFieldChange('password')}
            error={errors.password}
            aria-invalid={Boolean(errors.password)}
          />
          <FormStatus status={status} />
          <Button type="submit" variant="primary" className="auth-card__submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
        <p className="auth-card__hint">Demo: admin@gerrymandyrealtors.com / admin123</p>
        <div className="auth-card__actions">
          <Button to={ROUTES.REGISTER} variant="outline">
            Register
          </Button>
        </div>
        <p className="auth-card__switch">
          Don&apos;t have an account? <Link to={ROUTES.REGISTER}>Create one</Link>
        </p>
        <Button to={ROUTES.HOME} variant="outline">
          Back to Website
        </Button>
      </Reveal>
    </div>
  );
}

export default Login;
