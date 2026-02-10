import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';

export default function Register() {
  const navigate = useNavigate();
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const [formData, setFormData] = useState({
    companyName: '',
    industry: '',
    companySize: '',
    country: '',
    companyEmail: '',
    adminName: '',
    adminEmail: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });

  const [showOptional, setShowOptional] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Show success dialog
    setShowSuccessDialog(true);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      padding: '40px 20px'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      maxWidth: '1200px',
      margin: '0 auto 40px auto',
      padding: '0 20px'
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
    signInLink: {
      fontSize: '14px',
      color: '#6b7280'
    },
    signInButton: {
      color: '#7c3aed',
      fontWeight: '600',
      cursor: 'pointer',
      textDecoration: 'none',
      marginLeft: '4px',
      transition: 'color 0.3s'
    },
    mainContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.2fr 1fr',
      gap: '32px',
      alignItems: 'start'
    },
    formSection: {
      background: 'white',
      borderRadius: '16px',
      padding: '40px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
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
      textAlign: 'center'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 20px 0',
      paddingBottom: '12px',
      borderBottom: '1px solid #e5e7eb'
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px',
      marginBottom: '20px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151'
    },
    required: {
      color: '#ef4444',
      marginLeft: '2px'
    },
    input: {
      padding: '10px 14px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none',
      transition: 'all 0.3s',
      background: 'white'
    },
    select: {
      padding: '10px 14px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none',
      transition: 'all 0.3s',
      background: 'white',
      cursor: 'pointer'
    },
    hint: {
      fontSize: '12px',
      color: '#9ca3af',
      marginTop: '4px'
    },
    optionalSection: {
      marginTop: '20px',
      paddingTop: '20px',
      borderTop: '1px solid #e5e7eb'
    },
    optionalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer',
      padding: '8px 0'
    },
    optionalTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827'
    },
    chevron: {
      width: '20px',
      height: '20px',
      color: '#6b7280',
      transition: 'transform 0.3s'
    },
    checkboxContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginTop: '24px'
    },
    checkbox: {
      width: '16px',
      height: '16px',
      cursor: 'pointer'
    },
    checkboxLabel: {
      fontSize: '14px',
      color: '#374151'
    },
    link: {
      color: '#7c3aed',
      textDecoration: 'none',
      fontWeight: '500'
    },
    submitButton: {
      width: '100%',
      padding: '14px',
      background: 'linear-gradient(to right, #7c3aed, #ec4899)',
      color: 'white',
      fontSize: '16px',
      fontWeight: '600',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      marginTop: '24px',
      transition: 'all 0.3s',
      boxShadow: '0 4px 6px rgba(124, 58, 237, 0.2)'
    },
    infoPanel: {
      background: 'white',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb',
      position: 'sticky',
      top: '40px'
    },
    infoPanelTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 24px 0',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    stepsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    stepItem: {
      display: 'flex',
      gap: '12px'
    },
    stepIcon: {
      width: '28px',
      height: '28px',
      borderRadius: '8px',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      fontSize: '14px',
      fontWeight: 'bold'
    },
    stepContent: {
      flex: 1
    },
    stepTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    stepDescription: {
      fontSize: '13px',
      color: '#6b7280',
      lineHeight: '1.5',
      margin: 0
    },
    disclaimer: {
      marginTop: '24px',
      padding: '16px',
      background: '#fef3c7',
      borderRadius: '8px',
      fontSize: '12px',
      color: '#92400e',
      lineHeight: '1.5'
    },
    featureCards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
      marginTop: '60px',
      maxWidth: '1200px',
      margin: '60px auto 0 auto'
    },
    featureCard: {
      background: 'white',
      padding: '24px',
      borderRadius: '12px',
      border: '1px solid #e5e7eb',
      textAlign: 'center',
      transition: 'all 0.3s',
      cursor: 'pointer'
    },
    featureIcon: {
      width: '48px',
      height: '48px',
      margin: '0 auto 16px auto',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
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
      margin: 0,
      lineHeight: '1.5'
    },
    footer: {
      maxWidth: '1200px',
      margin: '60px auto 0 auto',
      padding: '24px 20px',
      borderTop: '1px solid #e5e7eb',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    footerLinks: {
      display: 'flex',
      gap: '24px'
    },
    footerLink: {
      fontSize: '14px',
      color: '#6b7280',
      textDecoration: 'none',
      transition: 'color 0.3s'
    },
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    },
    successDialog: {
      background: 'white',
      borderRadius: '16px',
      padding: '48px 40px',
      textAlign: 'center',
      maxWidth: '400px',
      width: '90%',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
    },
    checkmarkCircle: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      background: '#f0fdf4',
      border: '3px solid #e5e7eb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 24px auto'
    },
    checkmark: {
      width: '40px',
      height: '40px',
      color: '#22c55e'
    },
    successTitle: {
      fontSize: '24px',
      fontWeight: 'semibold',
      color: '#111827',
      margin: '0 0 8px 0'
    },
    successMessage: {
      fontSize: '14px',
      color: '#6b7280',
      margin: '0 0 32px 0',
      fontWeight: '400'
    },
    okButton: {
      padding: '12px 32px',
      background: '#7c3aed',
      color: 'white',
      fontSize: '14px',
      fontWeight: '600',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s'
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo} onClick={() => navigate('/')}>
          <img src={logo} alt="CollaboX Logo" style={{height: '40px', width: 'auto', cursor: 'pointer'}} />
        </div>
        <div style={styles.signInLink}>
          Already Registered?{' '}
          <span 
            style={styles.signInButton}
            onMouseEnter={(e) => e.target.style.color = '#6d28d9'}
            onMouseLeave={(e) => e.target.style.color = '#7c3aed'}
            onClick={() => navigate('/signin')}
          >
            Sign in
          </span>
        </div>
      </header>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Form Section */}
        <div style={styles.formSection}>
          <h1 style={styles.title}>Create Your Company Workspace</h1>
          <p style={styles.subtitle}>
            Register your company to enable intelligent project planning and smart team formation
          </p>

          <form onSubmit={handleSubmit}>
            {/* Company Information */}
            <h2 style={styles.sectionTitle}>Company Information</h2>
            
            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Company Name <span style={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  name="companyName"
                  placeholder="ABC Corporation"
                  value={formData.companyName}
                  onChange={handleChange}
                  style={styles.input}
                  onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Industry/Domain <span style={styles.required}>*</span>
                </label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  style={styles.select}
                  onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  required
                >
                  <option value="">Select Industry</option>
                  <option value="technology">Technology</option>
                  <option value="finance">Finance</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="education">Education</option>
                  <option value="retail">Retail</option>
                  <option value="manufacturing">Manufacturing</option>
                </select>
              </div>
            </div>

            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Company Size <span style={styles.required}>*</span>
                </label>
                <select
                  name="companySize"
                  value={formData.companySize}
                  onChange={handleChange}
                  style={styles.select}
                  onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  required
                >
                  <option value="">Select Size</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="201-500">201-500 employees</option>
                  <option value="500+">500+ employees</option>
                </select>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Country/Region <span style={styles.required}>*</span>
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  style={styles.select}
                  onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  required
                >
                  <option value="">Select Country</option>
                  <option value="us">Sri Lanka</option>
                  <option value="uk">United Kingdom</option>
                  <option value="ca">Canada</option>
                  <option value="au">Australia</option>
                  <option value="in">India</option>
                  <option value="sg">Singapore</option>
                </select>
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>
                Company Email <span style={styles.required}>*</span>
              </label>
              <input
                type="email"
                name="companyEmail"
                placeholder="contact@abccorp.com"
                value={formData.companyEmail}
                onChange={handleChange}
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                required
              />
              <span style={styles.hint}>Use your official company domain email</span>
            </div>

            {/* Administrator Account */}
            <h2 style={{...styles.sectionTitle, marginTop: '32px'}}>Administrator Account</h2>
            
            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Administrator Name <span style={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  name="adminName"
                  placeholder="John Doe"
                  value={formData.adminName}
                  onChange={handleChange}
                  style={styles.input}
                  onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Administrator Email <span style={styles.required}>*</span>
                </label>
                <input
                  type="email"
                  name="adminEmail"
                  placeholder="john.doe@abccorp.com"
                  value={formData.adminEmail}
                  onChange={handleChange}
                  style={styles.input}
                  onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  required
                />
              </div>
            </div>

            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Password <span style={styles.required}>*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  style={styles.input}
                  onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Confirm Password <span style={styles.required}>*</span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  style={styles.input}
                  onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  required
                />
              </div>
            </div>

            {/* Optional Configuration */}
            <div style={styles.optionalSection}>
              <div 
                style={styles.optionalHeader}
                onClick={() => setShowOptional(!showOptional)}
              >
                <span style={styles.optionalTitle}>Optional Configuration</span>
                <svg 
                  style={{
                    ...styles.chevron,
                    transform: showOptional ? 'rotate(180deg)' : 'rotate(0deg)'
                  }} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              {showOptional && (
                <div style={{marginTop: '16px', color: '#6b7280', fontSize: '14px'}}>
                  Additional settings will be available after registration
                </div>
              )}
            </div>

            {/* Terms and Conditions */}
            <div style={styles.checkboxContainer}>
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                style={styles.checkbox}
                required
              />
              <label style={styles.checkboxLabel}>
                I agree to the{' '}
                <a href="/terms" style={styles.link}>Terms Of Service</a> and{' '}
                <a href="/privacy" style={styles.link}>Privacy Policy</a>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              style={styles.submitButton}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 12px rgba(124, 58, 237, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 6px rgba(124, 58, 237, 0.2)';
              }}
            >
              Create Company Workspace
            </button>
          </form>
        </div>

        {/* Info Panel */}
        <div style={styles.infoPanel}>
          <h3 style={styles.infoPanelTitle}>
            <svg style={{width: '20px', height: '20px', color: '#7c3aed'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            What Happens Next?
          </h3>

          <div style={styles.stepsList}>
            <div style={styles.stepItem}>
              <div style={styles.stepIcon}>1</div>
              <div style={styles.stepContent}>
                <h4 style={styles.stepTitle}>Smart Project Analysis</h4>
                <p style={styles.stepDescription}>
                  System analyzes project requirements and complexity automatically
                </p>
              </div>
            </div>

            <div style={styles.stepItem}>
              <div style={styles.stepIcon}>2</div>
              <div style={styles.stepContent}>
                <h4 style={styles.stepTitle}>Intelligent Team Formation</h4>
                <p style={styles.stepDescription}>
                  AI matches employees to best-suited tasks and projects
                </p>
              </div>
            </div>

            <div style={styles.stepItem}>
              <div style={styles.stepIcon}>3</div>
              <div style={styles.stepContent}>
                <h4 style={styles.stepTitle}>Success Score Generation</h4>
                <p style={styles.stepDescription}>
                  Transparent scoring allows project availability and team effectiveness
                </p>
              </div>
            </div>

            <div style={styles.stepItem}>
              <div style={styles.stepIcon}>4</div>
              <div style={styles.stepContent}>
                <h4 style={styles.stepTitle}>Centralized Dashboards</h4>
                <p style={styles.stepDescription}>
                  Managers and employees access real-time status of project and performance
                </p>
              </div>
            </div>
          </div>

          <div style={styles.disclaimer}>
            <strong>⚠ No manual intervention required.</strong><br />
            CollaboX handles team formation and task allocation intelligently.
          </div>
        </div>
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 style={styles.featureTitle}>Secure Data</h3>
          <p style={styles.featureDescription}>Enterprise-grade encryption</p>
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 style={styles.featureTitle}>Transparent Scoring</h3>
          <p style={styles.featureDescription}>Clear, data-backed insights</p>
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 style={styles.featureTitle}>Automated Matching</h3>
          <p style={styles.featureDescription}>Intelligent team formation</p>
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

      {/* Success Dialog */}
      {showSuccessDialog && (
        <div style={styles.overlay} onClick={() => setShowSuccessDialog(false)}>
          <div style={styles.successDialog} onClick={(e) => e.stopPropagation()}>
            <div style={styles.checkmarkCircle}>
              <svg 
                style={styles.checkmark} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={3} 
                  d="M5 13l4 4L19 7" 
                />
              </svg>
            </div>
            <p style={styles.successMessage}>Register successful!</p>
            <button
              style={styles.okButton}
              onClick={() => {
                setShowSuccessDialog(false);
                window.scrollTo(0, 0);
                navigate('/signin');
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#6d28d9';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#7c3aed';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Ok
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
