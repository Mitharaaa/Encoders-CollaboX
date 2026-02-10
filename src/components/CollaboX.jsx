import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';

export default function CollaboX() {
  const navigate = useNavigate();

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #f8fafc, #faf5ff)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '24px 32px'
    },
    logoContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    logoIcon: {
      width: '48px',
      height: '48px',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
    },
    logoText: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    },
    logoSubtext: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0
    },
    headerButtons: {
      display: 'flex',
      gap: '12px'
    },
    signInButton: {
      padding: '10px 24px',
      color: '#7c3aed',
      fontWeight: '600',
      borderRadius: '8px',
      border: '2px solid #e5e7eb',
      background: 'white',
      cursor: 'pointer',
      transition: 'all 0.3s'
    },
    registerButton: {
      padding: '10px 24px',
      background: 'linear-gradient(to right, #7c3aed, #6d28d9)',
      color: 'white',
      fontWeight: '600',
      borderRadius: '8px',
      border: 'none',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      cursor: 'pointer',
      transition: 'all 0.3s'
    },
    main: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '64px 32px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '48px',
      alignItems: 'center'
    },
    leftColumn: {
      display: 'flex',
      flexDirection: 'column',
      gap: '32px'
    },
    heading: {
      fontSize: '48px',
      fontWeight: 'bold',
      color: '#111827',
      lineHeight: '1.2',
      margin: 0
    },
    gradientText: {
      background: 'linear-gradient(to right, #7c3aed, #6d28d9)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    description: {
      fontSize: '18px',
      color: '#4b5563',
      lineHeight: '1.6',
      maxWidth: '500px'
    },
    ctaButtons: {
      display: 'flex',
      gap: '16px'
    },
    registerNowButton: {
      padding: '16px 32px',
      background: 'linear-gradient(to right, #7c3aed, #6d28d9)',
      color: 'white',
      fontWeight: '600',
      borderRadius: '12px',
      border: 'none',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.3s'
    },
    signInButtonAlt: {
      padding: '16px 32px',
      color: '#374151',
      fontWeight: '600',
      borderRadius: '12px',
      border: '2px solid #e5e7eb',
      background: 'white',
      cursor: 'pointer',
      transition: 'all 0.3s'
    },
    stats: {
      display: 'flex',
      gap: '32px',
      paddingTop: '16px'
    },
    statItem: {
      display: 'flex',
      flexDirection: 'column'
    },
    statNumber: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#7c3aed'
    },
    statLabel: {
      fontSize: '14px',
      color: '#4b5563',
      marginTop: '4px'
    },
    dashboardCard: {
      background: 'white',
      borderRadius: '24px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      padding: '32px'
    },
    dashboardHeader: {
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      borderRadius: '16px',
      padding: '24px',
      color: 'white',
      marginBottom: '24px'
    },
    dashboardTitle: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '24px'
    },
    titleLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '18px',
      fontWeight: '600'
    },
    livePreviewBadge: {
      padding: '4px 12px',
      background: 'rgba(255, 255, 255, 0.2)',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500'
    },
    metricsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '16px'
    },
    metricCard: {
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '12px',
      padding: '16px',
      backdropFilter: 'blur(10px)'
    },
    metricLabel: {
      fontSize: '14px',
      opacity: '0.9',
      marginBottom: '4px'
    },
    metricValue: {
      fontSize: '28px',
      fontWeight: 'bold'
    },
    projectsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    },
    projectCard: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px',
      borderRadius: '12px',
      border: '2px solid #f3f4f6',
      background: 'white',
      transition: 'all 0.3s',
      cursor: 'pointer'
    },
    projectLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    projectIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    projectInfo: {
      display: 'flex',
      flexDirection: 'column'
    },
    projectName: {
      fontWeight: '600',
      color: '#111827',
      marginBottom: '4px'
    },
    projectDetails: {
      fontSize: '14px',
      color: '#6b7280'
    },
    statusBadge: {
      padding: '6px 16px',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600'
    },
    greenIcon: {
      background: '#dcfce7'
    },
    blueIcon: {
      background: '#dbeafe'
    },
    purpleIcon: {
      background: '#f3e8ff'
    },
    activeBadge: {
      background: '#dcfce7',
      color: '#15803d'
    },
    planningBadge: {
      background: '#dbeafe',
      color: '#1e40af'
    },
    reviewBadge: {
      background: '#f3e8ff',
      color: '#6d28d9'
    },
    capabilitiesSection: {
      padding: '80px 32px',
      background: 'linear-gradient(to bottom, #faf5ff, #f8fafc)'
    },
    capabilitiesContainer: {
      maxWidth: '1280px',
      margin: '0 auto',
      textAlign: 'center'
    },
    capabilitiesTitle: {
      fontSize: '40px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 16px 0'
    },
    capabilitiesSubtitle: {
      fontSize: '16px',
      color: '#6b7280',
      lineHeight: '1.6',
      marginBottom: '48px'
    },
    capabilitiesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '24px',
      marginTop: '48px'
    },
    capabilityCard: {
      background: 'white',
      padding: '32px 24px',
      borderRadius: '16px',
      border: '1px solid #f3f4f6',
      textAlign: 'left',
      transition: 'all 0.3s',
      cursor: 'pointer',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    },
    capabilityIcon: {
      width: '56px',
      height: '56px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '20px'
    },
    capabilityTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 12px 0'
    },
    capabilityDescription: {
      fontSize: '14px',
      color: '#6b7280',
      lineHeight: '1.6',
      margin: 0
    },
    howItWorksSection: {
      padding: '80px 32px',
      background: '#f8fafc'
    },
    howItWorksContainer: {
      maxWidth: '1280px',
      margin: '0 auto',
      textAlign: 'center'
    },
    howItWorksTitle: {
      fontSize: '40px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 16px 0'
    },
    howItWorksSubtitle: {
      fontSize: '16px',
      color: '#6b7280',
      lineHeight: '1.6',
      marginBottom: '48px'
    },
    stepsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '32px',
      marginTop: '48px',
      position: 'relative'
    },
    stepCard: {
      background: 'white',
      padding: '32px 24px',
      borderRadius: '16px',
      border: '1px solid #f3f4f6',
      textAlign: 'center',
      position: 'relative',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s'
    },
    stepNumber: {
      position: 'absolute',
      top: '-20px',
      left: '24px',
      width: '40px',
      height: '40px',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      color: 'white',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
      fontWeight: 'bold',
      boxShadow: '0 4px 6px rgba(124, 58, 237, 0.3)'
    },
    stepLine: {
      position: 'absolute',
      top: '0',
      right: '-32px',
      width: '32px',
      height: '2px',
      background: '#e5e7eb',
      display: 'none'
    },
    stepIconContainer: {
      width: '64px',
      height: '64px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 20px auto'
    },
    stepTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 12px 0'
    },
    stepDescription: {
      fontSize: '14px',
      color: '#6b7280',
      lineHeight: '1.6',
      margin: 0
    },
    rolesSection: {
      padding: '80px 32px',
      background: 'white'
    },
    rolesContainer: {
      maxWidth: '1280px',
      margin: '0 auto',
      textAlign: 'center'
    },
    rolesTitle: {
      fontSize: '40px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 16px 0'
    },
    rolesSubtitle: {
      fontSize: '16px',
      color: '#6b7280',
      lineHeight: '1.6',
      marginBottom: '48px'
    },
    rolesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '32px',
      marginTop: '48px'
    },
    roleCard: {
      background: 'linear-gradient(to bottom right, #f8fafc, #f1f5f9)',
      padding: '32px',
      borderRadius: '20px',
      border: '1px solid #e5e7eb',
      textAlign: 'left',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
    },
    roleHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '32px'
    },
    roleIcon: {
      width: '64px',
      height: '64px',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      flexShrink: 0
    },
    roleTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    roleSubtitle: {
      fontSize: '14px',
      color: '#7c3aed',
      fontWeight: '600',
      margin: 0
    },
    featuresList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    featureItem: {
      display: 'flex',
      gap: '12px',
      alignItems: 'flex-start'
    },
    checkIcon: {
      width: '24px',
      height: '24px',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      borderRadius: '6px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      marginTop: '2px'
    },
    featureName: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    featureDescription: {
      fontSize: '14px',
      color: '#6b7280',
      lineHeight: '1.5',
      margin: 0
    },
    benefitsSection: {
      padding: '80px 32px',
      background: '#f8fafc'
    },
    benefitsContainer: {
      maxWidth: '1280px',
      margin: '0 auto',
      textAlign: 'center'
    },
    benefitsTitle: {
      fontSize: '40px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 16px 0'
    },
    benefitsSubtitle: {
      fontSize: '16px',
      color: '#6b7280',
      lineHeight: '1.6',
      marginBottom: '48px'
    },
    benefitsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '24px',
      marginTop: '48px'
    },
    benefitCard: {
      background: 'white',
      padding: '32px 24px',
      borderRadius: '16px',
      border: '1px solid #f3f4f6',
      textAlign: 'center',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s'
    },
    benefitIcon: {
      width: '56px',
      height: '56px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 20px auto',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    },
    benefitTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 12px 0'
    },
    benefitDescription: {
      fontSize: '14px',
      color: '#6b7280',
      lineHeight: '1.5',
      margin: 0
    },
    ctaSection: {
      padding: '80px 32px',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      textAlign: 'center'
    },
    ctaContainer: {
      maxWidth: '1280px',
      margin: '0 auto'
    },
    ctaTitle: {
      fontSize: '40px',
      fontWeight: 'bold',
      color: 'white',
      margin: '0 0 16px 0'
    },
    ctaSubtitle: {
      fontSize: '16px',
      color: 'rgba(255, 255, 255, 0.9)',
      lineHeight: '1.6',
      marginBottom: '32px'
    },
    ctaButtons: {
      display: 'flex',
      gap: '16px',
      justifyContent: 'center',
      marginBottom: '48px'
    },
    ctaRegisterButton: {
      padding: '16px 32px',
      background: 'white',
      color: '#7c3aed',
      fontWeight: '600',
      borderRadius: '12px',
      border: 'none',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.3s',
      fontSize: '16px'
    },
    ctaSignInButton: {
      padding: '16px 32px',
      background: 'transparent',
      color: 'white',
      fontWeight: '600',
      borderRadius: '12px',
      border: '2px solid white',
      cursor: 'pointer',
      transition: 'all 0.3s',
      fontSize: '16px'
    },
    statsContainer: {
      display: 'flex',
      gap: '64px',
      justifyContent: 'center',
      paddingTop: '16px'
    },
    statNumberLarge: {
      fontSize: '48px',
      fontWeight: 'bold',
      color: 'white'
    },
    statLabelWhite: {
      fontSize: '14px',
      color: 'rgba(255, 255, 255, 0.9)',
      marginTop: '4px'
    },
    footer: {
      padding: '32px 32px',
      background: '#1f2937',
      color: 'white'
    },
    footerContainer: {
      maxWidth: '1280px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    footerLeft: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    footerLogoContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    footerLogoIcon: {
      width: '40px',
      height: '40px',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    footerLogoText: {
      fontSize: '18px',
      fontWeight: 'bold',
      margin: 0,
      color: 'white'
    },
    footerLogoSubtext: {
      fontSize: '12px',
      color: '#9ca3af',
      margin: 0
    },
    footerCopyright: {
      fontSize: '14px',
      color: '#9ca3af',
      margin: 0
    },
    footerRight: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      alignItems: 'flex-end'
    },
    footerLinks: {
      display: 'flex',
      gap: '32px'
    },
    footerLink: {
      fontSize: '14px',
      color: '#d1d5db',
      textDecoration: 'none',
      transition: 'color 0.3s',
      cursor: 'pointer'
    },
    footerSocials: {
      display: 'flex',
      gap: '16px'
    },
    socialIcon: {
      width: '36px',
      height: '36px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#9ca3af',
      transition: 'color 0.3s',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logoContainer}>
          <img src={logo} alt="CollaboX Logo" style={{height: '48px', width: 'auto'}} />
        </div>
        <div style={styles.headerButtons}>
          <button 
            style={styles.signInButton}
            onClick={() => navigate('/signin')}
          >
            Sign In
          </button>
          <button 
            style={styles.registerButton}
            onClick={() => navigate('/register')}
          >
            Register
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Left Column */}
        <div style={styles.leftColumn}>
          <div>
            <h2 style={styles.heading}>
              Intelligent Team Formation<br />
              for <span style={styles.gradientText}>Smarter Project<br />Execution</span>
            </h2>
            <p style={styles.description}>
              CollaboX helps organizations automatically match projects with the most suitable employees using intelligent analysis and transparent success scores.
            </p>
          </div>

          <div style={styles.ctaButtons}>
            <button 
              style={styles.registerNowButton}
              onClick={() => navigate('/register')}
            >
              Register Now
              <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button 
              style={styles.signInButtonAlt}
              onClick={() => navigate('/signin')}
            >
              Sign In
            </button>
          </div>

          {/* Stats */}
          <div style={styles.stats}>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>95%</div>
              <div style={styles.statLabel}>Match Accuracy</div>
            </div>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>50%</div>
              <div style={styles.statLabel}>Time Saved</div>
            </div>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>100%</div>
              <div style={styles.statLabel}>Transparency</div>
            </div>
          </div>
        </div>

        {/* Right Column - Dashboard Preview */}
        <div>
          <div style={styles.dashboardCard}>
            {/* Dashboard Header */}
            <div style={styles.dashboardHeader}>
              <div style={styles.dashboardTitle}>
                <div style={styles.titleLeft}>
                  <svg style={{width: '24px', height: '24px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span>Project Dashboard</span>
                </div>
                <span style={styles.livePreviewBadge}>Live Preview</span>
              </div>
              <div style={styles.metricsGrid}>
                <div style={styles.metricCard}>
                  <div style={styles.metricLabel}>Total Projects</div>
                  <div style={styles.metricValue}>24</div>
                </div>
                <div style={styles.metricCard}>
                  <div style={styles.metricLabel}>Active Teams</div>
                  <div style={styles.metricValue}>18</div>
                </div>
                <div style={styles.metricCard}>
                  <div style={styles.metricLabel}>Success Rate</div>
                  <div style={styles.metricValue}>92%</div>
                </div>
              </div>
            </div>

            {/* Project Cards */}
            <div style={styles.projectsList}>
              {/* Website Redesign */}
              <div style={styles.projectCard}>
                <div style={styles.projectLeft}>
                  <div style={{...styles.projectIcon, ...styles.greenIcon}}>
                    <svg style={{width: '24px', height: '24px', color: '#15803d'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div style={styles.projectInfo}>
                    <div style={styles.projectName}>Website Redesign</div>
                    <div style={styles.projectDetails}>4 members • 85% match</div>
                  </div>
                </div>
                <span style={{...styles.statusBadge, ...styles.activeBadge}}>Active</span>
              </div>

              {/* Mobile App Development */}
              <div style={styles.projectCard}>
                <div style={styles.projectLeft}>
                  <div style={{...styles.projectIcon, ...styles.blueIcon}}>
                    <svg style={{width: '24px', height: '24px', color: '#1e40af'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div style={styles.projectInfo}>
                    <div style={styles.projectName}>Mobile App Development</div>
                    <div style={styles.projectDetails}>6 members • 92% match</div>
                  </div>
                </div>
                <span style={{...styles.statusBadge, ...styles.planningBadge}}>Planning</span>
              </div>

              {/* Data Analytics Platform */}
              <div style={styles.projectCard}>
                <div style={styles.projectLeft}>
                  <div style={{...styles.projectIcon, ...styles.purpleIcon}}>
                    <svg style={{width: '24px', height: '24px', color: '#6d28d9'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div style={styles.projectInfo}>
                    <div style={styles.projectName}>Data Analytics Platform</div>
                    <div style={styles.projectDetails}>5 members • 88% match</div>
                  </div>
                </div>
                <span style={{...styles.statusBadge, ...styles.reviewBadge}}>Review</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Core System Capabilities Section */}
      <section style={styles.capabilitiesSection}>
        <div style={styles.capabilitiesContainer}>
          <h2 style={styles.capabilitiesTitle}>Core System Capabilities</h2>
          <p style={styles.capabilitiesSubtitle}>
            Powerful features designed to streamline team formation and project management<br />
            through intelligent automation
          </p>

          <div style={styles.capabilitiesGrid}>
            {/* Smart Project Analysis */}
            <div style={styles.capabilityCard}>
              <div style={{...styles.capabilityIcon, background: 'linear-gradient(to bottom right, #3b82f6, #2563eb)'}}>
                <svg style={{width: '28px', height: '28px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 style={styles.capabilityTitle}>Smart Project Analysis</h3>
              <p style={styles.capabilityDescription}>
                Automatically analyzes project requirements, tasks, and technical needs to identify optimal team composition
              </p>
            </div>

            {/* Intelligent Matching */}
            <div style={styles.capabilityCard}>
              <div style={{...styles.capabilityIcon, background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)'}}>
                <svg style={{width: '28px', height: '28px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 style={styles.capabilityTitle}>Intelligent Matching</h3>
              <p style={styles.capabilityDescription}>
                Matches employees to projects based on skills, experience, availability, and historical performance data
              </p>
            </div>

            {/* Success Score Transparency */}
            <div style={styles.capabilityCard}>
              <div style={{...styles.capabilityIcon, background: 'linear-gradient(to bottom right, #10b981, #059669)'}}>
                <svg style={{width: '28px', height: '28px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 style={styles.capabilityTitle}>Success Score Transparency</h3>
              <p style={styles.capabilityDescription}>
                Provides clear, data-driven success scores for every team combination with detailed compatibility metrics
              </p>
            </div>

            {/* Centralized Dashboards */}
            <div style={styles.capabilityCard}>
              <div style={{...styles.capabilityIcon, background: 'linear-gradient(to bottom right, #ec4899, #db2777)'}}>
                <svg style={{width: '28px', height: '28px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
                </svg>
              </div>
              <h3 style={styles.capabilityTitle}>Centralized Dashboards</h3>
              <p style={styles.capabilityDescription}>
                Unified dashboards for managers and employees to monitor projects, tasks, and team performance in real-time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How the System Works Section */}
      <section style={styles.howItWorksSection}>
        <div style={styles.howItWorksContainer}>
          <h2 style={styles.howItWorksTitle}>How the System Works</h2>
          <p style={styles.howItWorksSubtitle}>
            A streamlined four-step process that transforms project requirements into optimal team<br />
            formations
          </p>

          <div style={styles.stepsGrid}>
            {/* Step 1 */}
            <div style={styles.stepCard}>
              <div style={styles.stepNumber}>1</div>
              <div style={styles.stepLine}></div>
              <div style={{...styles.stepIconContainer, background: '#eff6ff'}}>
                <svg style={{width: '28px', height: '28px', color: '#3b82f6'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 style={styles.stepTitle}>Define Requirements</h3>
              <p style={styles.stepDescription}>
                Manager creates project with detailed requirements, tasks, skills needed, and timeline
              </p>
            </div>

            {/* Step 2 */}
            <div style={styles.stepCard}>
              <div style={styles.stepNumber}>2</div>
              <div style={styles.stepLine}></div>
              <div style={{...styles.stepIconContainer, background: '#eff6ff'}}>
                <svg style={{width: '28px', height: '28px', color: '#3b82f6'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 style={styles.stepTitle}>Analyze & Process</h3>
              <p style={styles.stepDescription}>
                System analyzes tasks, evaluates employee skills, experience, and availability automatically
              </p>
            </div>

            {/* Step 3 */}
            <div style={styles.stepCard}>
              <div style={styles.stepNumber}>3</div>
              <div style={styles.stepLine}></div>
              <div style={{...styles.stepIconContainer, background: '#ecfdf5'}}>
                <svg style={{width: '28px', height: '28px', color: '#10b981'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 style={styles.stepTitle}>Generate Teams</h3>
              <p style={styles.stepDescription}>
                Best-fit teams are generated with transparent success scores and compatibility metrics
              </p>
            </div>

            {/* Step 4 */}
            <div style={styles.stepCard}>
              <div style={styles.stepNumber}>4</div>
              <div style={{...styles.stepIconContainer, background: '#faf5ff'}}>
                <svg style={{width: '28px', height: '28px', color: '#7c3aed'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 style={styles.stepTitle}>Monitor Progress</h3>
              <p style={styles.stepDescription}>
                Track project execution through centralized dashboards with real-time updates and insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* User Roles Overview Section */}
      <section style={styles.rolesSection}>
        <div style={styles.rolesContainer}>
          <h2 style={styles.rolesTitle}>User Roles Overview</h2>
          <p style={styles.rolesSubtitle}>
            Tailored experiences for managers and employees with role-specific capabilities and<br />
            insights
          </p>

          <div style={styles.rolesGrid}>
            {/* Managers Card */}
            <div style={styles.roleCard}>
              <div style={styles.roleHeader}>
                <div style={{...styles.roleIcon, background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)'}}>
                  <svg style={{width: '32px', height: '32px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h3 style={styles.roleTitle}>Managers</h3>
                  <p style={styles.roleSubtitle}>Project Leadership & Oversight</p>
                </div>
              </div>

              <div style={styles.featuresList}>
                <div style={styles.featureItem}>
                  <div style={styles.checkIcon}>
                    <svg style={{width: '16px', height: '16px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={styles.featureName}>Create Projects</h4>
                    <p style={styles.featureDescription}>
                      Define project requirements, tasks, skills needed, and timelines with detailed specifications
                    </p>
                  </div>
                </div>

                <div style={styles.featureItem}>
                  <div style={styles.checkIcon}>
                    <svg style={{width: '16px', height: '16px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={styles.featureName}>Review Team Compatibility</h4>
                    <p style={styles.featureDescription}>
                      Evaluate AI-generated team suggestions with detailed success scores and compatibility analysis
                    </p>
                  </div>
                </div>

                <div style={styles.featureItem}>
                  <div style={styles.checkIcon}>
                    <svg style={{width: '16px', height: '16px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={styles.featureName}>Monitor Progress</h4>
                    <p style={styles.featureDescription}>
                      Track project execution, team performance, and task completion through comprehensive dashboards
                    </p>
                  </div>
                </div>

                <div style={styles.featureItem}>
                  <div style={styles.checkIcon}>
                    <svg style={{width: '16px', height: '16px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={styles.featureName}>Access Analytics</h4>
                    <p style={styles.featureDescription}>
                      View detailed insights, reports, and performance metrics across all projects and teams
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Employees Card */}
            <div style={styles.roleCard}>
              <div style={styles.roleHeader}>
                <div style={{...styles.roleIcon, background: 'linear-gradient(to bottom right, #3b82f6, #2563eb)'}}>
                  <svg style={{width: '32px', height: '32px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h3 style={styles.roleTitle}>Employees</h3>
                  <p style={styles.roleSubtitle}>Project Participation & Growth</p>
                </div>
              </div>

              <div style={styles.featuresList}>
                <div style={styles.featureItem}>
                  <div style={styles.checkIcon}>
                    <svg style={{width: '16px', height: '16px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={styles.featureName}>View Available Projects</h4>
                    <p style={styles.featureDescription}>
                      Browse projects that match your skills and interests with detailed requirements and expectations
                    </p>
                  </div>
                </div>

                <div style={styles.featureItem}>
                  <div style={styles.checkIcon}>
                    <svg style={{width: '16px', height: '16px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={styles.featureName}>See Success Scores</h4>
                    <p style={styles.featureDescription}>
                      Understand your compatibility with projects through transparent success scores and match percentages
                    </p>
                  </div>
                </div>

                <div style={styles.featureItem}>
                  <div style={styles.checkIcon}>
                    <svg style={{width: '16px', height: '16px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={styles.featureName}>Track Tasks & Performance</h4>
                    <p style={styles.featureDescription}>
                      Monitor your assigned tasks, deadlines, and contributions through personalized dashboards
                    </p>
                  </div>
                </div>

                <div style={styles.featureItem}>
                  <div style={styles.checkIcon}>
                    <svg style={{width: '16px', height: '16px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={styles.featureName}>Collaborate Transparently</h4>
                    <p style={styles.featureDescription}>
                      Work with full visibility into project goals, team structure, and individual responsibilities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* System Benefits Section */}
      <section style={styles.benefitsSection}>
        <div style={styles.benefitsContainer}>
          <h2 style={styles.benefitsTitle}>System Benefits</h2>
          <p style={styles.benefitsSubtitle}>
            Measurable improvements in team formation efficiency, fairness, and project success<br />
            rates
          </p>

          <div style={styles.benefitsGrid}>
            {/* Eliminates Manual Formation */}
            <div style={styles.benefitCard}>
              <div style={{...styles.benefitIcon, background: 'linear-gradient(to bottom right, #ec4899, #db2777)'}}>
                <svg style={{width: '24px', height: '24px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 style={styles.benefitTitle}>Eliminates Manual Formation</h3>
              <p style={styles.benefitDescription}>
                Saves hours by automating the process of manually matching employees to projects
              </p>
            </div>

            {/* Improves Fairness & Transparency */}
            <div style={styles.benefitCard}>
              <div style={{...styles.benefitIcon, background: 'linear-gradient(to bottom right, #10b981, #059669)'}}>
                <svg style={{width: '24px', height: '24px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 style={styles.benefitTitle}>Improves Fairness & Transparency</h3>
              <p style={styles.benefitDescription}>
                Provides data-driven, objective, unbiased team formation with clear reasoning
              </p>
            </div>

            {/* Reduces Decision Time */}
            <div style={styles.benefitCard}>
              <div style={{...styles.benefitIcon, background: 'linear-gradient(to bottom right, #3b82f6, #2563eb)'}}>
                <svg style={{width: '24px', height: '24px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 style={styles.benefitTitle}>Reduces Decision Time</h3>
              <p style={styles.benefitDescription}>
                Instant team suggestions cut decision-making time from hours to minutes
              </p>
            </div>

            {/* Enhances Project Success */}
            <div style={styles.benefitCard}>
              <div style={{...styles.benefitIcon, background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)'}}>
                <svg style={{width: '24px', height: '24px', color: 'white'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 style={styles.benefitTitle}>Enhances Project Success</h3>
              <p style={styles.benefitDescription}>
                Optimal team matching leads to better collaboration, efficiency, and quality outcomes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaContainer}>
          <h2 style={styles.ctaTitle}>Start Using CollaboX to Build Better Teams</h2>
          <p style={styles.ctaSubtitle}>
            Join organizations that have transformed their project management with intelligent<br />
            team formation and transparent success metrics
          </p>

          <div style={styles.ctaButtons}>
            <button 
              style={styles.ctaRegisterButton}
              onClick={() => navigate('/register')}
            >
              Register Now
              <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button 
              style={styles.ctaSignInButton}
              onClick={() => navigate('/signin')}
            >
              Sign In
            </button>
          </div>

          <div style={styles.statsContainer}>
            <div style={styles.statItem}>
              <div style={styles.statNumberLarge}>500+</div>
              <div style={styles.statLabelWhite}>Projects Completed</div>
            </div>
            <div style={styles.statItem}>
              <div style={styles.statNumberLarge}>2,000+</div>
              <div style={styles.statLabelWhite}>Active Users</div>
            </div>
            <div style={styles.statItem}>
              <div style={styles.statNumberLarge}>95%</div>
              <div style={styles.statLabelWhite}>Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContainer}>
          <div style={styles.footerLeft}>
            <div style={styles.footerLogoContainer}>
              <img src={logo} alt="CollaboX Logo" style={{height: '40px', width: 'auto'}} />
            </div>
            <p style={styles.footerCopyright}>© 2024 CollaboX. All rights reserved.</p>
          </div>

          <div style={styles.footerRight}>
            <div style={styles.footerLinks}>
              <a 
                style={styles.footerLink}
                onClick={() => navigate('/about')}
                onMouseEnter={(e) => e.target.style.color = 'white'}
                onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
              >
                About System
              </a>
              <a 
                style={styles.footerLink}
                onClick={() => navigate('/features')}
                onMouseEnter={(e) => e.target.style.color = 'white'}
                onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
              >
                Features
              </a>
              <a 
                style={styles.footerLink}
                onClick={() => navigate('/contact')}
                onMouseEnter={(e) => e.target.style.color = 'white'}
                onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
              >
                Contact
              </a>
            </div>
            <div style={styles.footerSocials}>
              <a href="#" style={styles.socialIcon}>
                <svg style={{width: '20px', height: '20px'}} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" style={styles.socialIcon}>
                <svg style={{width: '20px', height: '20px'}} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <a href="#" style={styles.socialIcon}>
                <svg style={{width: '20px', height: '20px'}} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
