import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Loader2,
  GraduationCap,
  BookOpen,
  ArrowRight,
  Sparkles,
  CheckCircle,
  Globe,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { detectCountryFromBrowser } from '../../utils/currencies';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '' as 'student' | 'tutor' | '',
    country: detectCountryFromBrowser(),
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const navigate = useNavigate();
  const { register, isLoading, error, clearError } = useAuthStore();

  const countries = [
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'CA', name: 'Canada' },
    { code: 'AU', name: 'Australia' },
    { code: 'NG', name: 'Nigeria' },
    { code: 'IN', name: 'India' },
    { code: 'KE', name: 'Kenya' },
    { code: 'GH', name: 'Ghana' },
    { code: 'ZA', name: 'South Africa' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'PK', name: 'Pakistan' },
    { code: 'BD', name: 'Bangladesh' },
    { code: 'PH', name: 'Philippines' },
    { code: 'EG', name: 'Egypt' },
    { code: 'BR', name: 'Brazil' },
    { code: 'MX', name: 'Mexico' },
  ].sort((a, b) => a.name.localeCompare(b.name));

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.role) {
      newErrors.role = 'Please select your role';
    }

    if (!formData.country) {
      newErrors.country = 'Please select your country';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!validate()) return;

    try {
      await register({
        ...formData,
        role: formData.role as 'student' | 'tutor',
      });
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch {
      toast.error(error || 'Registration failed. Please try again.');
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="auth-form-container">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 mb-6">
          <Sparkles className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
          <span className="text-sm font-medium text-foreground">Get started free</span>
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Create your account
        </h1>
        <p className="text-muted-foreground">
          Join thousands of students and tutors today
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Role Selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">I want to...</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setFormData((prev) => ({ ...prev, role: 'student' }));
                setErrors((prev) => ({ ...prev, role: '' }));
              }}
              className={`auth-role-card text-center ${formData.role === 'student' ? 'selected' : ''}`}
            >
              <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-all ${
                formData.role === 'student'
                  ? 'bg-gradient-to-br from-primary to-blue-600 shadow-lg shadow-primary/25'
                  : 'bg-muted'
              }`}>
                <GraduationCap className={`w-6 h-6 ${formData.role === 'student' ? 'text-white' : 'text-muted-foreground'}`} />
              </div>
              <p className="font-semibold text-foreground">Get Help</p>
              <p className="text-xs text-muted-foreground mt-1">Find expert tutors</p>
              {formData.role === 'student' && (
                <div className="absolute top-3 right-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setFormData((prev) => ({ ...prev, role: 'tutor' }));
                setErrors((prev) => ({ ...prev, role: '' }));
              }}
              className={`auth-role-card text-center ${formData.role === 'tutor' ? 'selected' : ''}`}
            >
              <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-all ${
                formData.role === 'tutor'
                  ? 'bg-gradient-to-br from-secondary to-cyan-600 shadow-lg shadow-secondary/25'
                  : 'bg-muted'
              }`}>
                <BookOpen className={`w-6 h-6 ${formData.role === 'tutor' ? 'text-white' : 'text-muted-foreground'}`} />
              </div>
              <p className="font-semibold text-foreground">Earn Money</p>
              <p className="text-xs text-muted-foreground mt-1">Become a tutor</p>
              {formData.role === 'tutor' && (
                <div className="absolute top-3 right-3">
                  <CheckCircle className="w-5 h-5 text-secondary" />
                </div>
              )}
            </button>
          </div>
          {errors.role && (
            <p className="text-sm text-error flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-error" />
              {errors.role}
            </p>
          )}
        </div>

        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <label htmlFor="firstName" className="text-sm font-medium text-foreground">
              First Name
            </label>
            <div className={`auth-input-wrapper ${focusedField === 'firstName' ? 'focused' : ''} ${errors.firstName ? 'error' : ''}`}>
              <User className={`auth-input-icon ${focusedField === 'firstName' ? 'text-primary' : ''}`} />
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                onFocus={() => setFocusedField('firstName')}
                onBlur={() => setFocusedField(null)}
                placeholder="John"
                className="auth-input"
              />
            </div>
            {errors.firstName && (
              <p className="text-sm text-error flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-error" />
                {errors.firstName}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <label htmlFor="lastName" className="text-sm font-medium text-foreground">
              Last Name
            </label>
            <div className={`auth-input-wrapper ${focusedField === 'lastName' ? 'focused' : ''} ${errors.lastName ? 'error' : ''}`}>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                onFocus={() => setFocusedField('lastName')}
                onBlur={() => setFocusedField(null)}
                placeholder="Doe"
                className="auth-input"
                style={{ paddingLeft: '1rem' }}
              />
            </div>
            {errors.lastName && (
              <p className="text-sm text-error flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-error" />
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email Address
          </label>
          <div className={`auth-input-wrapper ${focusedField === 'email' ? 'focused' : ''} ${errors.email ? 'error' : ''}`}>
            <Mail className={`auth-input-icon ${focusedField === 'email' ? 'text-primary' : ''}`} />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              placeholder="you@example.com"
              className="auth-input"
            />
          </div>
          {errors.email && (
            <p className="text-sm text-error flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-error" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Country */}
        <div className="space-y-2">
          <label htmlFor="country" className="text-sm font-medium text-foreground">
            Country
          </label>
          <div className={`auth-input-wrapper ${focusedField === 'country' ? 'focused' : ''} ${errors.country ? 'error' : ''}`}>
            <Globe className={`auth-input-icon ${focusedField === 'country' ? 'text-primary' : ''}`} />
            <select
              id="country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              onFocus={() => setFocusedField('country')}
              onBlur={() => setFocusedField(null)}
              className="auth-input appearance-none cursor-pointer"
              style={{ paddingRight: '2.5rem' }}
            >
              <option value="">Select your country</option>
              {countries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>
          {errors.country && (
            <p className="text-sm text-error flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-error" />
              {errors.country}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-foreground">
            Password
          </label>
          <div className={`auth-input-wrapper ${focusedField === 'password' ? 'focused' : ''} ${errors.password ? 'error' : ''}`}>
            <Lock className={`auth-input-icon ${focusedField === 'password' ? 'text-primary' : ''}`} />
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
              placeholder="Create a password"
              className="auth-input"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="auth-input-toggle"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-sm text-error flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-error" />
              {errors.password}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
            Confirm Password
          </label>
          <div className={`auth-input-wrapper ${focusedField === 'confirmPassword' ? 'focused' : ''} ${errors.confirmPassword ? 'error' : ''}`}>
            <Lock className={`auth-input-icon ${focusedField === 'confirmPassword' ? 'text-primary' : ''}`} />
            <input
              type={showPassword ? 'text' : 'password'}
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              onFocus={() => setFocusedField('confirmPassword')}
              onBlur={() => setFocusedField(null)}
              placeholder="Confirm your password"
              className="auth-input"
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-sm text-error flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-error" />
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 rounded-xl bg-error/10 border border-error/20 text-error text-sm flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-error animate-pulse" />
            {error}
          </div>
        )}

        {/* Terms */}
        <p className="text-sm text-muted-foreground">
          By signing up, you agree to our{' '}
          <Link to="/terms" className="text-primary hover:text-primary/80 transition-colors">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link to="/privacy" className="text-primary hover:text-primary/80 transition-colors">
            Privacy Policy
          </Link>
        </p>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="auth-submit-btn group"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Creating account...
            </>
          ) : (
            <>
              Create Account
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* Login Link */}
      <p className="text-center text-muted-foreground mt-8">
        Already have an account?{' '}
        <Link to="/login" className="text-primary font-semibold hover:text-primary/80 transition-colors">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default Register;
