import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';

const TaskMatchInsight = () => {
  const navigate = useNavigate();

  const styles = {
    container: {
      display: 'flex',
      minHeight: '100vh',
      background: '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    sidebar: {
      width: '256px',
      background: 'white',
      borderRight: '1px solid #e5e7eb',
      display: 'flex',
      flexDirection: 'column'
    },
    logoSection: {
      padding: '24px',
      borderBottom: '1px solid #e5e7eb'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    logoIcon: {
      width: '32px',
      height: '32px',
      background: '#4f46e5',
      borderRadius: '8px',
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '2px',
      padding: '6px'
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
    nav: {
      flex: 1,
      padding: '16px'
    },
    navList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    navItem: {
      marginBottom: '4px'
    },
    navLink: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '10px 16px',
      color: '#374151',
      textDecoration: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.2s',
      cursor: 'pointer'
    },
    navLinkActive: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '10px 16px',
      background: '#eff6ff',
      color: '#4f46e5',
      textDecoration: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.2s',
      cursor: 'pointer'
    },
    divider: {
      margin: '16px 0',
      borderTop: '1px solid #e5e7eb'
    },
    mainContent: {
      flex: 1,
      padding: '32px 48px'
    },
    pageHeader: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#111827',
      marginBottom: '32px'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '12px'
    },
    sectionSubtitle: {
      fontSize: '14px',
      color: '#6b7280',
      marginBottom: '24px'
    },
    projectCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      border: '1px solid #e5e7eb'
    },
    projectInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    projectIcon: {
      width: '48px',
      height: '48px',
      background: '#7c3aed',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '24px'
    },
    projectDetails: {
      flex: 1
    },
    projectTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    projectType: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    },
    projectMeta: {
      display: 'flex',
      gap: '20px',
      marginTop: '12px'
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '13px',
      color: '#6b7280'
    },
    acceptingBadge: {
      padding: '8px 16px',
      background: '#d1fae5',
      color: '#059669',
      fontSize: '13px',
      fontWeight: '600',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    matchSection: {
      background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
      borderRadius: '12px',
      padding: '40px',
      marginBottom: '32px',
      display: 'flex',
      alignItems: 'center',
      gap: '48px'
    },
    circularScore: {
      position: 'relative',
      width: '140px',
      height: '140px',
      flexShrink: 0
    },
    circularScoreInner: {
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      background: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      position: 'relative',
      zIndex: 1
    },
    scoreNumber: {
      fontSize: '42px',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      margin: 0,
      lineHeight: '1'
    },
    scoreLabel: {
      fontSize: '12px',
      color: '#6b7280',
      fontWeight: '500',
      marginTop: '4px'
    },
    circularProgress: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      transform: 'rotate(-90deg)'
    },
    matchText: {
      flex: 1
    },
    matchTitle: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 12px 0'
    },
    matchDescription: {
      fontSize: '15px',
      color: '#374151',
      lineHeight: '1.6',
      margin: 0
    },
    reasonsSection: {
      marginTop: '32px'
    },
    reasonsTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    reasonCard: {
      background: '#f0fdf4',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '16px',
      border: '1px solid #bbf7d0'
    },
    reasonHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '12px'
    },
    checkIcon: {
      width: '24px',
      height: '24px',
      background: '#10b981',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      flexShrink: 0
    },
    reasonTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    reasonDescription: {
      fontSize: '14px',
      color: '#374151',
      lineHeight: '1.6',
      margin: 0,
      paddingLeft: '36px'
    },
    growthSection: {
      marginTop: '48px',
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb'
    },
    growthHeader: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    suggestionCard: {
      background: '#f0f9ff',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '12px',
      border: '1px solid #bae6fd'
    },
    suggestionHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '8px'
    },
    suggestionIcon: {
      width: '20px',
      height: '20px',
      color: '#0284c7',
      flexShrink: 0,
      marginTop: '2px'
    },
    suggestionTitle: {
      fontSize: '15px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    suggestionDescription: {
      fontSize: '13px',
      color: '#374151',
      lineHeight: '1.5',
      margin: '0 0 8px 0',
      paddingLeft: '32px'
    },
    suggestionLink: {
      fontSize: '13px',
      color: '#0284c7',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      paddingLeft: '32px',
      cursor: 'pointer',
      textDecoration: 'none'
    },
    detailsSection: {
      marginTop: '24px',
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb'
    },
    detailsHeader: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    detailsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '24px',
      marginBottom: '24px'
    },
    detailItem: {
      display: 'flex',
      gap: '12px'
    },
    detailIconWrapper: {
      width: '40px',
      height: '40px',
      background: '#eff6ff',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    },
    detailIcon: {
      width: '20px',
      height: '20px',
      color: '#3b82f6'
    },
    detailContent: {
      flex: 1
    },
    detailTitle: {
      fontSize: '15px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    detailText: {
      fontSize: '13px',
      color: '#6b7280',
      lineHeight: '1.5',
      margin: 0
    },
    selectionSection: {
      background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
      borderRadius: '12px',
      padding: '32px',
      marginTop: '24px',
      display: 'flex',
      gap: '32px',
      alignItems: 'center'
    },
    selectionBadge: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      background: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      border: '6px solid #10b981',
      flexShrink: 0
    },
    selectionBadgeText: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#10b981',
      margin: 0
    },
    selectionBadgeLabel: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0
    },
    selectionContent: {
      flex: 1
    },
    selectionTitle: {
      fontSize: '22px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 12px 0'
    },
    selectionText: {
      fontSize: '14px',
      color: '#374151',
      lineHeight: '1.6',
      marginBottom: '16px'
    },
    selectionFactors: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 8px 0'
    },
    selectionList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    selectionListItem: {
      fontSize: '13px',
      color: '#374151',
      marginBottom: '4px',
      paddingLeft: '20px',
      position: 'relative'
    },
    actionButtons: {
      marginTop: '32px',
      display: 'flex',
      gap: '12px',
      paddingBottom: '32px'
    },
    applyButton: {
      padding: '14px 32px',
      background: '#5b21b6',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    secondaryButton: {
      padding: '14px 24px',
      background: 'white',
      color: '#374151',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '15px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    disclaimer: {
      fontSize: '12px',
      color: '#6b7280',
      textAlign: 'center',
      marginTop: '24px',
      paddingBottom: '24px'
    }
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.logoSection}>
          <div style={{...styles.logo, cursor: 'pointer'}} onClick={() => navigate('/dashboard-employee')}>
            <img 
              src={logo} 
              alt="CollabX Logo" 
              style={{height: '50px'}}
            />
          </div>
        </div>

        <nav style={styles.nav}>
          <ul style={styles.navList}>
            <li style={styles.navItem}>
              <a href="/dashboard-employee" style={styles.navLinkActive}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Dashboard</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="/profile" style={styles.navLink}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Profile</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="/tasks" style={styles.navLink}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span>My tasks</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="/status" style={styles.navLink}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>Status</span>
              </a>
            </li>
          </ul>

          <div style={styles.divider}></div>

          <ul style={styles.navList}>
            <li style={styles.navItem}>
              <a href="/preferences" style={styles.navLink}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Preferences</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <h1 style={styles.pageHeader}>Task Match Insight</h1>

        <div>
          <h2 style={styles.sectionTitle}>Your Match With This Project</h2>
          <p style={styles.sectionSubtitle}>Understand your fit, improve your score and make an informed decision</p>

          <div style={styles.projectCard}>
            <div style={styles.projectInfo}>
              <div style={styles.projectIcon}>📱</div>
              <div style={styles.projectDetails}>
                <h3 style={styles.projectTitle}>Q4 Mobile App Redesign</h3>
                <p style={styles.projectType}>UI/UX Design Project</p>
                <div style={styles.projectMeta}>
                  <div style={styles.metaItem}>
                    <svg style={{width: '16px', height: '16px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Deadline: Jan 31, 2025</span>
                  </div>
                  <div style={styles.metaItem}>
                    <svg style={{width: '16px', height: '16px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>Team size: 3-6 Total</span>
                  </div>
                  <div style={styles.metaItem}>
                    <svg style={{width: '16px', height: '16px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Apply by: Jan 21, 2025</span>
                  </div>
                </div>
              </div>
            </div>
            <div style={styles.acceptingBadge}>
              <svg style={{width: '16px', height: '16px'}} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Accepting Applications
            </div>
          </div>

          <div style={styles.matchSection}>
            <div style={styles.circularScore}>
              <svg style={styles.circularProgress} width="140" height="140">
                <circle
                  cx="70"
                  cy="70"
                  r="60"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <circle
                  cx="70"
                  cy="70"
                  r="60"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  strokeDasharray="377"
                  strokeDashoffset="38"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
              </svg>
              <div style={styles.circularScoreInner}>
                <p style={styles.scoreNumber}>94%</p>
                <p style={styles.scoreLabel}>Match Score</p>
              </div>
            </div>

            <div style={styles.matchText}>
              <h2 style={styles.matchTitle}>Excellent Match!</h2>
              <p style={styles.matchDescription}>
                You are a strong candidate for this project. Your skills, experience, and availability align very well with the project requirements.
              </p>
            </div>
          </div>

          <div style={styles.reasonsSection}>
            <h3 style={styles.reasonsTitle}>
              <svg style={{width: '24px', height: '24px', color: '#10b981'}} fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
              </svg>
              Why You Are A Good Fit
            </h3>

            <div style={styles.reasonCard}>
              <div style={styles.reasonHeader}>
                <div style={styles.checkIcon}>
                  <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 style={styles.reasonTitle}>Strong Skill Match</h4>
              </div>
              <p style={styles.reasonDescription}>
                You have Figma, UI/UX Design, and Prototyping skills that directly match the project's core requirements. These are critical for mobile app redesign work.
              </p>
            </div>

            <div style={styles.reasonCard}>
              <div style={styles.reasonHeader}>
                <div style={styles.checkIcon}>
                  <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 style={styles.reasonTitle}>Relevant Experience</h4>
              </div>
              <p style={styles.reasonDescription}>
                You have successfully completed 3 similar mobile design projects in the past 12 months with an average success rate of 96%.
              </p>
            </div>

            <div style={styles.reasonCard}>
              <div style={styles.reasonHeader}>
                <div style={styles.checkIcon}>
                  <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 style={styles.reasonTitle}>Excellent Availability</h4>
              </div>
              <p style={styles.reasonDescription}>
                Your current workload is ~55% (LOW), giving you ample capacity to dedicate quality time to this project without overextension.
              </p>
            </div>

            <div style={styles.reasonCard}>
              <div style={styles.reasonHeader}>
                <div style={styles.checkIcon}>
                  <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 style={styles.reasonTitle}>Timeline Alignment</h4>
              </div>
              <p style={styles.reasonDescription}>
                Your availability perfectly aligns with the project deadline (Mar 31, 2025), and you have no conflicting commitments during this period.
              </p>
            </div>
          </div>

          {/* Growth Opportunities Section */}
          <div style={styles.growthSection}>
            <h3 style={styles.growthHeader}>
              <svg style={{width: '24px', height: '24px', color: '#3b82f6'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              Growth Opportunities
            </h3>

            <div style={styles.suggestionCard}>
              <div style={styles.suggestionHeader}>
                <svg style={styles.suggestionIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <div style={{flex: 1}}>
                  <h4 style={styles.suggestionTitle}>Boost Your Future Match Scores</h4>
                </div>
              </div>
              <p style={styles.suggestionDescription}>
                These suggestions can help you become an even stronger candidate for similar projects in the future. They're not requirements for this application.
              </p>
            </div>

            <div style={styles.suggestionCard}>
              <div style={styles.suggestionHeader}>
                <svg style={styles.suggestionIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <div style={{flex: 1}}>
                  <h4 style={styles.suggestionTitle}>Consider Learning React Native</h4>
                </div>
              </div>
              <p style={styles.suggestionDescription}>
                While not required, basic knowledge of React Native could help you collaborate more effectively with developers on mobile projects.
              </p>
              <a 
                style={styles.suggestionLink}
                onClick={() => navigate('/learning-resources')}
              >
                <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View Learning Resources
              </a>
            </div>

            <div style={styles.suggestionCard}>
              <div style={styles.suggestionHeader}>
                <svg style={styles.suggestionIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <div style={{flex: 1}}>
                  <h4 style={styles.suggestionTitle}>Expand Mobile - First Design Experience</h4>
                </div>
              </div>
              <p style={styles.suggestionDescription}>
                You have strong general UI design skills. Building more mobile-specific portfolio pieces could strengthen future mobile project matches.
              </p>
              <a style={styles.suggestionLink}>
                <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Explore Mobile Design Courses
              </a>
            </div>

            <div style={styles.suggestionCard}>
              <div style={styles.suggestionHeader}>
                <svg style={styles.suggestionIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <div style={{flex: 1}}>
                  <h4 style={styles.suggestionTitle}>Strengthen Cross-Functional Collaboration</h4>
                </div>
              </div>
              <p style={styles.suggestionDescription}>
                Participating in multi-week standups or cross-team critiques can improve your team compatibility score and broaden your project opportunities.
              </p>
            </div>
          </div>

          {/* Project Details Section */}
          <div style={styles.detailsSection}>
            <h3 style={styles.detailsHeader}>
              <svg style={{width: '24px', height: '24px', color: '#ef4444'}} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Project Details and Impact
            </h3>

            <div style={styles.detailsGrid}>
              <div style={styles.detailItem}>
                <div style={styles.detailIconWrapper}>
                  <svg style={styles.detailIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div style={styles.detailContent}>
                  <h4 style={styles.detailTitle}>Team Status</h4>
                  <p style={styles.detailText}>
                    Currently: 3 out of 6 spots filled. The team is actively looking for talented designers with development skills.
                  </p>
                </div>
              </div>

              <div style={styles.detailItem}>
                <div style={styles.detailIconWrapper}>
                  <svg style={styles.detailIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div style={styles.detailContent}>
                  <h4 style={styles.detailTitle}>Fair Selection Process</h4>
                  <p style={styles.detailText}>
                    Your application will be evaluated alongside others based on objective criteria: skill match, past fit, availability, and past performance. The AI system ensures fair, transparent, and unbiased team formation.
                  </p>
                </div>
              </div>

              <div style={styles.detailItem}>
                <div style={styles.detailIconWrapper}>
                  <svg style={styles.detailIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div style={styles.detailContent}>
                  <h4 style={styles.detailTitle}>Application Deadline</h4>
                  <p style={styles.detailText}>
                    Submit by March 15, 2025 - January 15, 2025. Team formation will begin shortly after.
                  </p>
                </div>
              </div>

              <div style={styles.detailItem}>
                <div style={styles.detailIconWrapper}>
                  <svg style={styles.detailIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div style={styles.detailContent}>
                  <h4 style={styles.detailTitle}>Estimated Workload Impact</h4>
                  <p style={styles.detailText}>
                    ~15-20 hrs/week initially, tapering into testing. Once weekly standups and workload from stakeholder demos: your team will match viability capacity.
                  </p>
                </div>
              </div>
            </div>

            {/* Selection Likelihood */}
            <div style={styles.selectionSection}>
              <div style={styles.selectionBadge}>
                <p style={styles.selectionBadgeText}>High</p>
                <p style={styles.selectionBadgeLabel}>Probability</p>
              </div>
              <div style={styles.selectionContent}>
                <h4 style={styles.selectionTitle}>Strong Selection Likelihood</h4>
                <p style={styles.selectionText}>
                  Based on your 94% match score, current team needs, and the number of open positions, you have a high probability of being selected if you apply.
                </p>
                <p style={styles.selectionFactors}>Factors in Your Favor:</p>
                <ul style={styles.selectionList}>
                  <li style={styles.selectionListItem}>
                    <span style={{position: 'absolute', left: 0}}>✓</span>
                    Your skills match the 85% threshold for strong candidates
                  </li>
                  <li style={styles.selectionListItem}>
                    <span style={{position: 'absolute', left: 0}}>✓</span>
                    You are among the top 3 candidates so far
                  </li>
                  <li style={styles.selectionListItem}>
                    <span style={{position: 'absolute', left: 0}}>✓</span>
                    Your skills directly match priority requirements
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={styles.actionButtons}>
            <button 
              style={styles.applyButton}
              onMouseEnter={(e) => e.target.style.background = '#4c1d95'}
              onMouseLeave={(e) => e.target.style.background = '#5b21b6'}
            >
              <svg style={{width: '18px', height: '18px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Apply to Project
            </button>
            <button 
              style={styles.secondaryButton}
              onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
              onMouseLeave={(e) => e.target.style.background = 'white'}
            >
              <svg style={{width: '18px', height: '18px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              Save for Later
            </button>
            <button 
              style={styles.secondaryButton}
              onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
              onMouseLeave={(e) => e.target.style.background = 'white'}
            >
              Export as a PDF
            </button>
            <button 
              style={styles.secondaryButton}
              onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
              onMouseLeave={(e) => e.target.style.background = 'white'}
            >
              <svg style={{width: '18px', height: '18px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Not Interested
            </button>
          </div>

          <p style={styles.disclaimer}>
            By applying you agree to be considered for this project. You can withdraw your application anytime before team finalization.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TaskMatchInsight;
