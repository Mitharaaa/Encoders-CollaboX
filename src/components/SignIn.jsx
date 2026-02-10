import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';

export default function SignIn() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleEmployeeSignIn = (e) => {
    e.preventDefault();
    
    // Check employee credentials
    if (formData.email === 'asheni.e@collabox.com' && formData.password === '789456') {
      // Store authentication state
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', formData.email);
      localStorage.setItem('userRole', 'employee');
      
      // Redirect to employee dashboard
      navigate('/dashboard-employee');
    } else {
      // Show error message
      setError('Invalid email or password. Please try again.');
    }
  };

  const handleManagerSignIn = (e) => {
    e.preventDefault();
    
    // Check manager credentials
    if (formData.email === 'mithara.m@collabox.com' && formData.password === '123456') {
      // Store authentication state
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', formData.email);
      localStorage.setItem('userRole', 'manager');
      
      // Redirect to manager dashboard
      navigate('/dashboard');
    } else {
      // Show error message
      setError('Invalid email or password. Please try again.');
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      display: 'flex',
      flexDirection: 'column'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '24px 48px',
      background: 'white',
      borderBottom: '1px solid #e5e7eb'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer'
    },
    logoIcon: {
      width: '32px',
      height: '32px',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      borderRadius: '6px',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '2px',
      padding: '4px'
    },
    logoDot: {
      width: '6px',
      height: '6px',
      background: 'white',
      borderRadius: '1px'
    },
    logoText: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#111827'
    },
    headerLinks: {
      display: 'flex',
      gap: '24px',
      alignItems: 'center'
    },
    headerLink: {
      fontSize: '14px',
      color: '#6b7280',
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'color 0.3s'
    },
    mainContent: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px'
    },
    formContainer: {
      width: '100%',
      maxWidth: '480px'
    },
    formCard: {
      background: 'white',
      borderRadius: '16px',
      padding: '48px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
      border: '1px solid #e5e7eb'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 8px 0',
      textAlign: 'center'
    },
    subtitle: {
      fontSize: '14px',
      color: '#6b7280',
      margin: '0 0 32px 0',
      textAlign: 'center',
      lineHeight: '1.5'
    },
    errorBox: {
      display: 'flex',
      gap: '12px',
      padding: '12px',
      background: '#fef2f2',
      borderRadius: '8px',
      marginBottom: '20px',
      border: '1px solid #fecaca'
    },
    errorIcon: {
      width: '20px',
      height: '20px',
      color: '#dc2626',
      flexShrink: 0,
      marginTop: '2px'
    },
    errorText: {
      fontSize: '13px',
      color: '#991b1b',
      lineHeight: '1.5',
      margin: 0
    },
    formGroup: {
      marginBottom: '20px'
    },
    label: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '8px',
      display: 'block'
    },
    inputWrapper: {
      position: 'relative'
    },
    input: {
      width: '100%',
      padding: '12px 40px 12px 40px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none',
      transition: 'all 0.3s',
      background: 'white',
      boxSizing: 'border-box'
    },
    inputIcon: {
      position: 'absolute',
      left: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '20px',
      height: '20px',
      color: '#9ca3af'
    },
    eyeIcon: {
      position: 'absolute',
      right: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '20px',
      height: '20px',
      color: '#9ca3af',
      cursor: 'pointer'
    },
    rememberForgotRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    checkboxContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    checkbox: {
      width: '16px',
      height: '16px',
      cursor: 'pointer'
    },
    checkboxLabel: {
      fontSize: '14px',
      color: '#374151',
      cursor: 'pointer'
    },
    forgotLink: {
      fontSize: '14px',
      color: '#7c3aed',
      textDecoration: 'none',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'color 0.3s'
    },
    infoBox: {
      display: 'flex',
      gap: '12px',
      padding: '12px',
      background: '#eff6ff',
      borderRadius: '8px',
      marginBottom: '24px',
      border: '1px solid #bfdbfe'
    },
    infoIcon: {
      width: '20px',
      height: '20px',
      color: '#3b82f6',
      flexShrink: 0,
      marginTop: '2px'
    },
    infoText: {
      fontSize: '13px',
      color: '#1e40af',
      lineHeight: '1.5',
      margin: 0
    },
    buttonGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      marginBottom: '24px'
    },
    employeeButton: {
      width: '100%',
      padding: '14px',
      fontSize: '15px',
      fontWeight: '600',
      color: 'white',
      background: 'linear-gradient(to right, #7c3aed, #6d28d9)',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s',
      boxShadow: '0 4px 6px rgba(124, 58, 237, 0.2)'
    },
    managerButton: {
      width: '100%',
      padding: '14px',
      fontSize: '15px',
      fontWeight: '600',
      color: 'white',
      background: 'linear-gradient(to right, #ec4899, #db2777)',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s',
      boxShadow: '0 4px 6px rgba(236, 72, 153, 0.2)'
    },
    registerLink: {
      textAlign: 'center',
      fontSize: '14px',
      color: '#6b7280'
    },
    link: {
      color: '#7c3aed',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'color 0.3s'
    },
    featureCards: {
      marginTop: '32px',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '16px'
    },
    featureCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s',
      textAlign: 'center'
    },
    featureIcon: {
      width: '48px',
      height: '48px',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 16px'
    },
    featureTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 8px 0'
    },
    featureDescription: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    },
    footer: {
      padding: '24px 48px',
      background: 'white',
      borderTop: '1px solid #e5e7eb'
    },
    footerLinks: {
      display: 'flex',
      justifyContent: 'center',
      gap: '32px'
    },
    footerLink: {
      fontSize: '14px',
      color: '#6b7280',
      textDecoration: 'none',
      transition: 'color 0.3s',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo} onClick={() => navigate('/')}>
          <img src={logo} alt="CollaboX Logo" style={{height: '40px', width: 'auto', cursor: 'pointer'}} />
        </div>
        <nav style={styles.headerLinks}>
          <a href="/features" style={styles.headerLink}>Features</a>
          <a href="/about" style={styles.headerLink}>About</a>
          <a href="/contact" style={styles.headerLink}>Contact</a>
        </nav>
      </header>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.formContainer}>
          <div style={styles.formCard}>
            <h1 style={styles.title}>Welcome back!</h1>
            <p style={styles.subtitle}>
              Sign in to access your workspace and collaborate with your team.
            </p>

            {/* Error Message */}
            {error && (
              <div style={styles.errorBox}>
                <svg style={styles.errorIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p style={styles.errorText}>{error}</p>
              </div>
            )}

            <form>
              {/* Email Field */}
              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <div style={styles.inputWrapper}>
                  <svg style={styles.inputIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    style={styles.input}
                    onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div style={styles.formGroup}>
                <label style={styles.label}>Password</label>
                <div style={styles.inputWrapper}>
                  <svg style={styles.inputIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    style={styles.input}
                    onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    required
                  />
                  <svg 
                    style={styles.eyeIcon}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    onClick={() => setShowPassword(!showPassword)}
                    onMouseEnter={(e) => e.target.style.color = '#7c3aed'}
                    onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
                  >
                    {showPassword ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    )}
                  </svg>
                </div>
              </div>

              {/* Remember Me / Forgot Password */}
              <div style={styles.rememberForgotRow}>
                <div style={styles.checkboxContainer}>
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    style={styles.checkbox}
                    id="rememberMe"
                  />
                  <label htmlFor="rememberMe" style={styles.checkboxLabel}>
                    Remember Password
                  </label>
                </div>
                <a 
                  href="/forgot-password" 
                  style={styles.forgotLink}
                  onMouseEnter={(e) => e.target.style.color = '#6d28d9'}
                  onMouseLeave={(e) => e.target.style.color = '#7c3aed'}
                >
                  Forgot password?
                </a>
              </div>

              {/* Info Box */}
              <div style={styles.infoBox}>
                <svg style={styles.infoIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p style={styles.infoText}>
                  You will be redirected to your assigned workspace after sign in.
                </p>
              </div>

              {/* Sign In Buttons */}
              <div style={styles.buttonGroup}>
                <button
                  type="button"
                  onClick={handleEmployeeSignIn}
                  style={styles.employeeButton}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 12px rgba(124, 58, 237, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 6px rgba(124, 58, 237, 0.2)';
                  }}
                >
                  Sign In as an Employee
                </button>
                <button
                  type="button"
                  onClick={handleManagerSignIn}
                  style={styles.managerButton}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 12px rgba(236, 72, 153, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 6px rgba(236, 72, 153, 0.2)';
                  }}
                >
                  Sign In as a Project Manager
                </button>
              </div>

              {/* Register Link */}
              <div style={styles.registerLink}>
                Company not registered?{' '}
                <span
                  style={styles.link}
                  onClick={() => navigate('/register')}
                  onMouseEnter={(e) => e.target.style.color = '#6d28d9'}
                  onMouseLeave={(e) => e.target.style.color = '#7c3aed'}
                >
                  Create company workspace
                </span>
              </div>
            </form>
          </div>

          {/* Feature Cards */}
          <div style={styles.featureCards}>
            <div
              style={styles.featureCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
              }}
            >
              <div style={styles.featureIcon}>
                <svg style={{width: '24px', height: '24px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 style={styles.featureTitle}>Secure Authentication</h3>
              <p style={styles.featureDescription}>End-to-end encrypted</p>
            </div>

            <div
              style={styles.featureCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
              }}
            >
              <div style={styles.featureIcon}>
                <svg style={{width: '24px', height: '24px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 style={styles.featureTitle}>Role-Based Access</h3>
              <p style={styles.featureDescription}>Automatic role routing</p>
            </div>

            <div
              style={styles.featureCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
              }}
            >
              <div style={styles.featureIcon}>
                <svg style={{width: '24px', height: '24px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 style={styles.featureTitle}>Encrypted Data</h3>
              <p style={styles.featureDescription}>Company privacy</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerLinks}>
          <a
            href="/support"
            style={styles.footerLink}
            onMouseEnter={(e) => e.target.style.color = '#111827'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            Support
          </a>
          <a
            href="/documentation"
            style={styles.footerLink}
            onMouseEnter={(e) => e.target.style.color = '#111827'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            Documentation
          </a>
          <a
            href="/privacy"
            style={styles.footerLink}
            onMouseEnter={(e) => e.target.style.color = '#111827'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            Privacy
          </a>
          <a
            href="/terms"
            style={styles.footerLink}
            onMouseEnter={(e) => e.target.style.color = '#111827'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            Terms
          </a>
        </div>
      </footer>
    </div>
  );
}
