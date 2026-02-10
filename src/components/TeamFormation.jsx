import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';
// Professional profile images - using real human photos
const avatarSJ = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces';
const avatarJA = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces';

const TeamFormation = () => {
  const navigate = useNavigate();
  const [projectName, setProjectName] = useState('Q4 Mobile App Redesign');
  const [projectDeadline, setProjectDeadline] = useState('17/01/2026');
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const handleConfirmTeam = () => {
    setShowSuccessDialog(true);
    setTimeout(() => {
      navigate('/project-board/new-project');
    }, 2000);
  };

  const styles = {
    container: {
      display: 'flex',
      height: '100vh',
      background: '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      overflow: 'hidden'
    },
    sidebar: {
      width: '256px',
      background: 'white',
      borderRight: '1px solid #e5e7eb',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0
    },
    sidebarLogo: {
      padding: '24px',
      borderBottom: '1px solid #e5e7eb',
      height: '88px',
      display: 'flex',
      alignItems: 'center',
      boxSizing: 'border-box'
    },
    logoContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer'
    },
    logoIcon: {
      width: '32px',
      height: '32px',
      background: '#6366f1',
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
      borderRadius: '2px'
    },
    logoText: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#111827'
    },
    nav: {
      flex: 1,
      padding: '16px',
      overflowY: 'auto'
    },
    navList: {
      listStyle: 'none',
      margin: 0,
      padding: 0
    },
    navItem: {
      marginBottom: '4px'
    },
    navLink: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      color: '#6b7280',
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    navLinkActive: {
      background: '#eef2ff',
      color: '#6366f1'
    },
    settingsSection: {
      marginTop: '32px'
    },
    settingsLabel: {
      fontSize: '12px',
      color: '#9ca3af',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      padding: '0 16px',
      marginBottom: '8px'
    },
    userProfile: {
      padding: '16px',
      borderTop: '1px solid #e5e7eb'
    },
    profileContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    avatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    profileInfo: {
      flex: 1
    },
    profileName: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#111827',
      margin: 0
    },
    profileRole: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0
    },
    mainContent: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    },
    header: {
      background: 'white',
      borderBottom: '1px solid #e5e7eb',
      padding: '24px 32px',
      flexShrink: 0,
      height: '88px',
      display: 'flex',
      alignItems: 'center',
      boxSizing: 'border-box'
    },
    pageTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    main: {
      padding: '32px',
      overflowY: 'auto',
      flex: 1
    },
    contentHeader: {
      marginBottom: '24px'
    },
    mainTitle: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 8px 0'
    },
    subtitle: {
      fontSize: '14px',
      color: '#6b7280',
      margin: 0
    },
    section: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb',
      marginBottom: '24px'
    },
    sectionHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '24px'
    },
    sectionTitleContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    stepNumber: {
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      background: '#e0e7ff',
      color: '#6366f1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px',
      fontWeight: '600',
      flexShrink: 0
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    completeBadge: {
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500',
      background: '#d1fae5',
      color: '#065f46'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '24px',
      marginBottom: '16px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column'
    },
    label: {
      fontSize: '13px',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '8px'
    },
    input: {
      padding: '10px 12px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none',
      transition: 'border-color 0.2s',
      background: 'white'
    },
    dateInputWrapper: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    },
    dateInput: {
      padding: '10px 40px 10px 12px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none',
      transition: 'border-color 0.2s',
      background: 'white',
      width: '100%'
    },
    calendarIcon: {
      position: 'absolute',
      right: '12px',
      pointerEvents: 'none',
      color: '#6b7280'
    },
    actionButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 16px',
      fontSize: '14px',
      fontWeight: '500',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      background: 'white',
      color: '#374151',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    analysisSection: {
      border: '2px dashed #e5e7eb',
      borderRadius: '12px',
      padding: '32px',
      marginTop: '24px'
    },
    analysisTitleContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '32px'
    },
    metricsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '16px',
      marginBottom: '32px'
    },
    metricCard: {
      background: '#EFF3FB',
      padding: '20px',
      borderRadius: '8px',
      textAlign: 'center'
    },
    metricLabel: {
      fontSize: '12px',
      color: '#6b7280',
      margin: '0 0 8px 0',
      fontWeight: '500'
    },
    metricValue: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    },
    metricValueHigh: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#ec4899',
      margin: 0
    },
    metricValueCritical: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#ef4444',
      margin: 0
    },
    tasksGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '24px',
      marginBottom: '24px'
    },
    taskColumn: {
      display: 'flex',
      flexDirection: 'column'
    },
    taskColumnTitle: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '12px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    taskList: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    taskItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '14px',
      color: '#374151'
    },
    taskItemWithBadge: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: '14px',
      color: '#374151'
    },
    taskBadge: {
      width: '24px',
      height: '24px',
      borderRadius: '50%',
      background: '#e0e7ff',
      color: '#6366f1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: '600',
      flexShrink: 0
    },
    skillBadge: {
      padding: '6px 12px',
      borderRadius: '16px',
      fontSize: '12px',
      fontWeight: '500',
      display: 'inline-block',
      marginRight: '8px',
      marginBottom: '8px'
    },
    generateButton: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      padding: '12px 24px',
      fontSize: '14px',
      fontWeight: '500',
      border: 'none',
      borderRadius: '8px',
      background: '#be185d',
      color: 'white',
      cursor: 'pointer',
      transition: 'background 0.2s',
      flex: 1
    },
    exportButton: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      padding: '12px 24px',
      fontSize: '14px',
      fontWeight: '500',
      border: '1px solid #be185d',
      borderRadius: '8px',
      background: 'white',
      color: '#be185d',
      cursor: 'pointer',
      transition: 'all 0.2s',
      flex: 1
    },
    buttonContainer: {
      display: 'flex',
      gap: '12px',
      width: '100%'
    },
    employeeNote: {
      fontSize: '13px',
      color: '#6b7280',
      fontStyle: 'italic',
      marginTop: '16px',
      textAlign: 'center'
    },
    iconBtn: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: '#6b7280',
      padding: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarLogo}>
          <div style={styles.logoContainer} onClick={() => navigate('/dashboard')}>
            <img src={logo} alt="CollaboX Logo" style={{height: '50px'}} />
          </div>
        </div>

        <nav style={styles.nav}>
          <ul style={styles.navList}>
            <li style={styles.navItem}>
              <div style={styles.navLink} onClick={() => navigate('/dashboard')}>
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Dashboard
              </div>
            </li>
            <li style={styles.navItem}>
              <div 
                style={styles.navLink}
                onClick={() => navigate('/applications')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Applications
              </div>
            </li>
            <li style={styles.navItem}>
              <div style={{...styles.navLink, ...styles.navLinkActive}}>
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Team Formation
              </div>
            </li>
            <li style={styles.navItem}>
              <div style={styles.navLink} onClick={() => navigate("/teams")}>
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Teams
              </div>
            </li>
            <li style={styles.navItem}>
              <div style={styles.navLink} onClick={() => navigate("/employees")}>
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Employees
              </div>
            </li>
          </ul>

          <div style={styles.settingsSection}>
            <p style={styles.settingsLabel}>Settings</p>
            <div style={styles.navLink}>
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Preferences
            </div>
          </div>
        </nav>

        <div style={styles.userProfile}>
          <div style={styles.profileContainer}>
            <img src={avatarJA} alt="John Anderson" style={styles.avatar} />
            <div style={styles.profileInfo}>
              <p style={styles.profileName}>John Anderson</p>
              <p style={styles.profileRole}>Admin</p>
            </div>
            <button style={styles.iconBtn}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={styles.pageTitle}>AI - Powered Team Formation</h1>
        </header>

        {/* Main */}
        <main style={styles.main}>
          {/* Page Title */}
          <div style={styles.contentHeader}>
            <h2 style={styles.mainTitle}>Create New Project Team</h2>
            <p style={styles.subtitle}>Create high-performing teams automatically based on project goals and deadlines</p>
          </div>

          {/* Section 1: Project Details */}
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitleContainer}>
                <div style={styles.stepNumber}>1</div>
                <h3 style={styles.sectionTitle}>Project Details</h3>
              </div>
              <span style={styles.completeBadge}>Complete</span>
            </div>

            <div style={styles.formGrid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Project Name</label>
                <input 
                  type="text" 
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  style={styles.input}
                  onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Project Deadline</label>
                <div style={styles.dateInputWrapper}>
                  <input 
                    type="text" 
                    value={projectDeadline}
                    onChange={(e) => setProjectDeadline(e.target.value)}
                    style={styles.dateInput}
                    onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  />
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={styles.calendarIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>

            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
              <button 
                style={styles.actionButton}
                onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
                onMouseLeave={(e) => e.target.style.background = 'white'}
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Re - Analyze Requirements
              </button>
            </div>
          </div>

          {/* Section 2: AI Requirement Analysis */}
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitleContainer}>
                <div style={styles.stepNumber}>2</div>
                <h3 style={styles.sectionTitle}>AI Requirement Analysis</h3>
              </div>
            </div>

            <div style={styles.analysisSection}>
              {/* Metrics */}
              <div style={styles.metricsGrid}>
                <div style={styles.metricCard}>
                  <p style={styles.metricLabel}>Team Size</p>
                  <h3 style={styles.metricValue}>6 Members</h3>
                </div>
                <div style={styles.metricCard}>
                  <p style={styles.metricLabel}>Duration</p>
                  <h3 style={styles.metricValue}>8 Weeks</h3>
                </div>
                <div style={styles.metricCard}>
                  <p style={styles.metricLabel}>Complexity</p>
                  <h3 style={styles.metricValueHigh}>High</h3>
                </div>
                <div style={styles.metricCard}>
                  <p style={styles.metricLabel}>Priority</p>
                  <h3 style={styles.metricValueCritical}>Critical</h3>
                </div>
              </div>

              {/* Tasks Grid */}
              <div style={styles.tasksGrid}>
                {/* IDENTIFIED TASKS */}
                <div style={styles.taskColumn}>
                  <h4 style={styles.taskColumnTitle}>IDENTIFIED TASKS</h4>
                  <ul style={styles.taskList}>
                    <li style={styles.taskItem}>
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      UI/UX Audit & Research
                    </li>
                    <li style={styles.taskItem}>
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Design System Update
                    </li>
                    <li style={styles.taskItem}>
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Frontend Development
                    </li>
                    <li style={styles.taskItem}>
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Backend Development
                    </li>
                    <li style={styles.taskItem}>
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      QA & Testing
                    </li>
                  </ul>
                </div>

                {/* IDENTIFIED TASKS (Roles) */}
                <div style={styles.taskColumn}>
                  <h4 style={styles.taskColumnTitle}>IDENTIFIED TASKS</h4>
                  <ul style={styles.taskList}>
                    <li style={styles.taskItemWithBadge}>
                      <span>Project Lead</span>
                      <span style={styles.taskBadge}>1</span>
                    </li>
                    <li style={styles.taskItemWithBadge}>
                      <span>UI/UX Designer</span>
                      <span style={styles.taskBadge}>1</span>
                    </li>
                    <li style={styles.taskItemWithBadge}>
                      <span>Frontend Developer</span>
                      <span style={styles.taskBadge}>2</span>
                    </li>
                    <li style={styles.taskItemWithBadge}>
                      <span>Backend Developer</span>
                      <span style={styles.taskBadge}>1</span>
                    </li>
                    <li style={styles.taskItemWithBadge}>
                      <span>QA Engineer</span>
                      <span style={styles.taskBadge}>1</span>
                    </li>
                  </ul>
                </div>

                {/* Required Skills */}
                <div style={styles.taskColumn}>
                  <h4 style={styles.taskColumnTitle}>Required Skills</h4>
                  <div>
                    <span style={{...styles.skillBadge, background: '#fce7f3', color: '#831843'}}>React Native</span>
                    <span style={{...styles.skillBadge, background: '#fce7f3', color: '#831843'}}>Figma</span>
                    <span style={{...styles.skillBadge, background: '#fce7f3', color: '#831843'}}>Node.js</span>
                    <span style={{...styles.skillBadge, background: '#f3f4f6', color: '#374151'}}>Type Script</span>
                    <span style={{...styles.skillBadge, background: '#f3f4f6', color: '#374151'}}>Agile</span>
                    <span style={{...styles.skillBadge, background: '#f3f4f6', color: '#374151'}}>Jest</span>
                  </div>
                </div>
              </div>

              {/* Generate Button */}
              <div style={styles.buttonContainer}>
                <button 
                  style={{...styles.generateButton, background: 'linear-gradient(135deg, #252AE9, #B915C8)'}}
                  onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                  onMouseLeave={(e) => e.target.style.opacity = '1'}
                >
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generate Optimal Team
                </button>

                <button 
                  style={{...styles.exportButton, background: 'linear-gradient(135deg, #252AE9, #B915C8)', color: 'white', border: 'none'}}
                  onMouseEnter={(e) => {
                    e.target.style.opacity = '0.9';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.opacity = '1';
                  }}
                >
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export PDF
                </button>

                <button 
                  style={{
                    padding: '12px 24px',
                    fontSize: '14px',
                    fontWeight: '500',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    background: 'white',
                    color: '#374151',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = '#6366f1';
                    e.target.style.color = '#6366f1';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = '#d1d5db';
                    e.target.style.color = '#374151';
                  }}
                >
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                  Publish Project
                </button>
              </div>

              <p style={styles.employeeNote}>
                Employees are based on skills, role fit, availability, workload, historical performance and compatibility
              </p>
            </div>
          </div>

          {/* Section 3: Overall Team Success Score */}
          <div style={{...styles.section, background: '#ecfdf5', border: '1px solid #a7f3d0'}}>
            <div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between'}}>
              <div style={{flex: 1}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px'}}>
                  <svg width="24" height="24" fill="none" stroke="#10b981" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 style={{fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0}}>
                    Overall Team Success Score
                  </h3>
                </div>
                <p style={{fontSize: '13px', color: '#6b7280', margin: '0 0 16px 36px'}}>
                  This team has excellent compatibility and skill coverage for your project requirements
                </p>
                <button 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 16px',
                    background: 'white',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '13px',
                    color: '#374151',
                    cursor: 'pointer',
                    marginLeft: '36px',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.borderColor = '#10b981'}
                  onMouseLeave={(e) => e.target.style.borderColor = '#d1d5db'}
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  View Score Breakdown
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              <div style={{textAlign: 'right'}}>
                <div style={{fontSize: '48px', fontWeight: 'bold', color: '#10b981', lineHeight: '1'}}>94%</div>
                <div style={{fontSize: '12px', color: '#059669', fontWeight: '500', marginTop: '4px'}}>EXCELLENT MATCH</div>
              </div>
            </div>
          </div>

          {/* Section 4: Suggested Team Members */}
          <div style={styles.section}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px'}}>
              <div>
                <h3 style={{fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 4px 0'}}>
                  Suggested Team Members
                </h3>
                <p style={{fontSize: '13px', color: '#6b7280', margin: 0}}>
                  AI selected based on role fit, skills, availability, and team dynamics
                </p>
              </div>
              <div style={{display: 'flex', gap: '8px'}}>
                <button
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 16px',
                    background: '#6366f1',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#4f46e5'}
                  onMouseLeave={(e) => e.target.style.background = '#6366f1'}
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filters
                </button>
                <button
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 16px',
                    background: 'white',
                    color: '#6366f1',
                    border: '1px solid #6366f1',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#eef2ff';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'white';
                  }}
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Regenerate Team
                </button>
              </div>
            </div>

            {/* Team Members Grid */}
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '24px'}}>
              {[
                {name: 'Asheni Bandara', role: 'Senior Product Designer', score: 88, workload: 35, workloadLabel: 'Low', workloadColor: '#f59e0b', skills: ['Figma', 'UI/UX', 'Prototyping', 'Design Systems'], gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces'},
                {name: 'Amata Muthugama', role: 'Lead Frontend Developer', score: 88, workload: 58, workloadLabel: 'Medium', workloadColor: '#3b82f6', skills: ['React Native', 'TypeScript', 'Leadership'], gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces'},
                {name: 'Pasan Rajinda', role: 'Frontend Developer', score: 86, workload: 21, workloadLabel: 'Low', workloadColor: '#f59e0b', skills: ['Jexon', 'Animation', 'Mobile Testing'], gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces'},
                {name: 'Mithara Dunusingha', role: 'QA Engineer', score: 88, workload: 85, workloadLabel: 'High', workloadColor: '#ef4444', skills: ['Agile', 'Scrum', 'Stakeholder Management'], gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=faces'},
                {name: 'Yashen Perera', role: 'Project Lead', score: 88, workload: 27, workloadLabel: 'Low', workloadColor: '#f59e0b', skills: ['Node.js', 'APIs', 'MongoDB'], gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces'},
                {name: 'James Marchell', role: 'Intern Software Engineer', score: 88, workload: 85, workloadLabel: 'High', workloadColor: '#ef4444', skills: ['Figma', 'React.js', 'SQL'], gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=faces'}
              ].map((member, idx) => (
                <div key={idx} style={{
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  padding: '20px'
                }}>
                  <div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px'}}>
                    <div style={{display: 'flex', gap: '12px'}}>
                      <img 
                        src={member.avatar} 
                        alt={member.name}
                        style={{
                          width: '48px', 
                          height: '48px', 
                          borderRadius: '50%', 
                          objectFit: 'cover',
                          flexShrink: 0
                        }} 
                      />
                      <div>
                        <h4 style={{fontSize: '15px', fontWeight: '600', color: '#111827', margin: '0 0 2px 0'}}>{member.name}</h4>
                        <p style={{fontSize: '13px', color: '#6b7280', margin: 0}}>{member.role}</p>
                      </div>
                    </div>
                    <div style={{display: 'flex', gap: '8px'}}>
                      <button style={{width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </button>
                      <button style={{width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div style={{display: 'flex', gap: '16px', marginBottom: '12px'}}>
                    <div style={{flex: 1}}>
                      <p style={{fontSize: '11px', color: '#6b7280', margin: '0 0 4px 0'}}>Individual Score</p>
                      <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                        <div style={{flex: 1, height: '6px', background: '#e5e7eb', borderRadius: '3px', overflow: 'hidden'}}>
                          <div style={{width: `${member.score}%`, height: '100%', background: '#10b981'}}></div>
                        </div>
                        <span style={{fontSize: '13px', fontWeight: '600', color: '#111827'}}>{member.score}%</span>
                      </div>
                    </div>
                    <div style={{flex: 1}}>
                      <p style={{fontSize: '11px', color: '#6b7280', margin: '0 0 4px 0'}}>Workload</p>
                      <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                        <div style={{flex: 1, height: '6px', background: '#e5e7eb', borderRadius: '3px', overflow: 'hidden'}}>
                          <div style={{width: `${member.workload}%`, height: '100%', background: member.workloadColor}}></div>
                        </div>
                        <span style={{fontSize: '13px', fontWeight: '600', color: '#111827'}}>{member.workloadLabel}({member.workload}%)</span>
                      </div>
                    </div>
                  </div>
                  <div style={{display: 'flex', gap: '6px', marginBottom: '12px', flexWrap: 'wrap'}}>
                    {member.skills.map((skill, i) => (
                      <span key={i} style={{padding: '4px 10px', background: '#f3f4f6', borderRadius: '4px', fontSize: '11px', color: '#374151'}}>{skill}</span>
                    ))}
                  </div>
                  <button
                    style={{
                      width: '100%',
                      padding: '10px',
                      background: '#eef2ff',
                      border: 'none',
                      borderRadius: '6px',
                      color: '#6366f1',
                      fontSize: '13px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#e0e7ff'}
                    onMouseLeave={(e) => e.target.style.background = '#eef2ff'}
                  >
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Why Selected
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {/* Add Member Button */}
            <div style={{
              padding: '32px',
              border: '2px dashed #d1d5db',
              borderRadius: '12px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onClick={() => navigate('/employees')}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#6366f1';
              e.currentTarget.style.background = '#f9fafb';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#d1d5db';
              e.currentTarget.style.background = 'transparent';
            }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                margin: '0 auto 12px auto',
                borderRadius: '50%',
                background: '#f3f4f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg width="24" height="24" fill="none" stroke="#6b7280" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h4 style={{fontSize: '14px', fontWeight: '600', color: '#111827', margin: '0 0 4px 0'}}>
                Add Member manually
              </h4>
              <p style={{fontSize: '13px', color: '#6b7280', margin: 0}}>
                Browse Employee Database
              </p>
            </div>
          </div>

          {/* Compare Alternative Teams Section */}
          <div style={{
            background: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '12px',
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '32px'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'white',
              border: '2px solid #86efac',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <svg width="24" height="24" fill="none" stroke="#16a34a" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div style={{flex: 1}}>
              <h3 style={{fontSize: '16px', fontWeight: '600', color: '#111827', margin: '0 0 4px 0'}}>
                Compare Alternative Teams
              </h3>
              <p style={{fontSize: '13px', color: '#6b7280', margin: 0}}>
                View two other team combinations with extension success scores
              </p>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div style={{
            background: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              background: '#f9fafb',
              borderRadius: '8px',
              border: '1px solid #e5e7eb'
            }}>
              <svg width="20" height="20" fill="none" stroke="#6b7280" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p style={{fontSize: '13px', color: '#374151', margin: 0, lineHeight: '1.4'}}>
                Confirming will automatically assign tasks, notify all members, and generate a centralized project dashboard
              </p>
            </div>

            <div style={{display: 'flex', gap: '12px', flexShrink: 0}}>
              <button
                style={{
                  padding: '10px 24px',
                  background: 'white',
                  color: '#6b7280',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = '#6366f1';
                  e.target.style.color = '#6366f1';
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = '#d1d5db';
                  e.target.style.color = '#6b7280';
                }}
              >
                Save Draft
              </button>
              <button
                onClick={handleConfirmTeam}
                style={{
                  padding: '10px 32px',
                  background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: '0 4px 6px rgba(99, 102, 241, 0.25)',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-1px)';
                  e.target.style.boxShadow = '0 6px 12px rgba(99, 102, 241, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 6px rgba(99, 102, 241, 0.25)';
                }}
              >
                Confirm Team & Create Project
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Success Dialog */}
      {showSuccessDialog && (
        <div style={{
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
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '32px',
            maxWidth: '400px',
            width: '90%',
            textAlign: 'center',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            animation: 'slideIn 0.3s ease-out'
          }}>
            <div style={{
              width: '64px',
              height: '64px',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px auto'
            }}>
              <svg width="32" height="32" fill="none" stroke="white" strokeWidth={3} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#111827',
              margin: '0 0 12px 0'
            }}>
              Project Created Successfully!
            </h3>
            <p style={{
              fontSize: '14px',
              color: '#6b7280',
              margin: '0 0 24px 0',
              lineHeight: '1.5'
            }}>
              Your team has been formed and all members have been notified. Redirecting to project board...
            </p>
            <div style={{
              width: '100%',
              height: '4px',
              background: '#e5e7eb',
              borderRadius: '2px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
                width: '100%',
                animation: 'progress 2s ease-in-out'
              }}></div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default TeamFormation;