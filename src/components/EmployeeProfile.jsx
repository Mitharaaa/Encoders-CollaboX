import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';

const EmployeeProfile = () => {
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
      background: '#e0e7ff',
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
    userProfile: {
      padding: '16px',
      borderTop: '1px solid #e5e7eb'
    },
    userProfileInner: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    userAvatar: {
      width: '40px',
      height: '40px',
      background: '#d1d5db',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151'
    },
    userName: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    userRole: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0
    },
    mainContent: {
      flex: 1,
      padding: '32px',
      overflowY: 'auto'
    },
    header: {
      marginBottom: '32px'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    subtitle: {
      fontSize: '14px',
      color: '#6b7280',
      margin: 0
    },
    profileCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '32px',
      marginBottom: '24px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    profileHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '24px',
      marginBottom: '32px'
    },
    avatarContainer: {
      position: 'relative'
    },
    profileAvatarLarge: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    onlineIndicator: {
      position: 'absolute',
      bottom: '8px',
      right: '8px',
      width: '20px',
      height: '20px',
      background: '#22c55e',
      border: '3px solid white',
      borderRadius: '50%'
    },
    profileInfo: {
      flex: 1
    },
    profileName: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    profileTitle: {
      fontSize: '16px',
      color: '#6b7280',
      margin: '0 0 16px 0'
    },
    profileMeta: {
      display: 'flex',
      gap: '24px',
      fontSize: '14px',
      color: '#6b7280'
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '16px',
      marginBottom: '32px'
    },
    statCard: {
      padding: '20px',
      borderRadius: '8px',
      textAlign: 'center'
    },
    statValue: {
      fontSize: '28px',
      fontWeight: 'bold',
      margin: '0 0 4px 0'
    },
    statLabel: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    },
    section: {
      marginBottom: '32px'
    },
    sectionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    addButton: {
      padding: '6px 12px',
      background: '#4f46e5',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    skillsContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      marginBottom: '16px'
    },
    skillTag: {
      padding: '6px 14px',
      background: '#e0e7ff',
      color: '#4f46e5',
      borderRadius: '20px',
      fontSize: '13px',
      fontWeight: '500'
    },
    skillsNote: {
      fontSize: '12px',
      color: '#6b7280',
      marginTop: '12px'
    },
    primaryRole: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px',
      background: '#f8fafc',
      borderRadius: '8px',
      marginBottom: '16px'
    },
    roleIcon: {
      width: '48px',
      height: '48px',
      background: '#4f46e5',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white'
    },
    roleInfo: {
      flex: 1
    },
    roleTitle: {
      fontSize: '15px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    roleDepartment: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    },
    secondarySkills: {
      display: 'flex',
      gap: '12px'
    },
    secondarySkillItem: {
      padding: '12px 16px',
      background: '#f8fafc',
      borderRadius: '8px',
      fontSize: '13px',
      fontWeight: '500',
      color: '#374151'
    },
    capacitySection: {
      marginBottom: '32px'
    },
    capacityBar: {
      display: 'flex',
      height: '32px',
      background: '#f3f4f6',
      borderRadius: '8px',
      overflow: 'hidden',
      marginBottom: '16px'
    },
    capacityFilled: {
      background: 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#78350f',
      fontSize: '13px',
      fontWeight: '600'
    },
    capacityStats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '16px'
    },
    capacityStat: {
      textAlign: 'center'
    },
    capacityValue: {
      fontSize: '22px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    capacityLabel: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    },
    infoBox: {
      padding: '16px',
      background: '#f0f9ff',
      border: '1px solid #bae6fd',
      borderRadius: '8px',
      display: 'flex',
      gap: '12px'
    },
    infoBoxIcon: {
      color: '#0284c7',
      flexShrink: 0
    },
    infoBoxText: {
      fontSize: '13px',
      color: '#0c4a6e',
      margin: 0,
      lineHeight: '1.5'
    },
    matchCard: {
      padding: '20px',
      background: '#f0fdf4',
      border: '1px solid #bbf7d0',
      borderRadius: '8px'
    },
    matchTitle: {
      fontSize: '15px',
      fontWeight: '600',
      color: '#166534',
      margin: '0 0 4px 0'
    },
    matchScore: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#16a34a',
      margin: '8px 0'
    },
    matchText: {
      fontSize: '13px',
      color: '#15803d',
      margin: 0,
      lineHeight: '1.5'
    },
    projectHistorySection: {
      marginTop: '32px'
    },
    tabContainer: {
      display: 'flex',
      gap: '16px',
      borderBottom: '2px solid #e5e7eb',
      marginBottom: '24px'
    },
    tab: {
      padding: '12px 0',
      fontSize: '14px',
      fontWeight: '500',
      color: '#6b7280',
      background: 'none',
      border: 'none',
      borderBottom: '2px solid transparent',
      cursor: 'pointer',
      transition: 'all 0.2s',
      position: 'relative',
      bottom: '-2px'
    },
    tabActive: {
      padding: '12px 0',
      fontSize: '14px',
      fontWeight: '600',
      color: '#4f46e5',
      background: 'none',
      border: 'none',
      borderBottom: '2px solid #4f46e5',
      cursor: 'pointer',
      transition: 'all 0.2s',
      position: 'relative',
      bottom: '-2px'
    },
    projectCard: {
      padding: '20px',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      marginBottom: '16px'
    },
    projectHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '12px'
    },
    projectTitleSection: {
      flex: 1
    },
    projectTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 8px 0'
    },
    projectMeta: {
      display: 'flex',
      gap: '16px',
      fontSize: '13px',
      color: '#6b7280'
    },
    projectMetaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px'
    },
    statusBadge: {
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500'
    },
    progressBarContainer: {
      marginTop: '12px'
    },
    progressBarWrapper: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    progressBarOuter: {
      flex: 1,
      height: '8px',
      background: '#e5e7eb',
      borderRadius: '4px',
      overflow: 'hidden'
    },
    progressBarInner: {
      height: '100%',
      borderRadius: '4px',
      transition: 'width 0.3s ease'
    },
    progressPercent: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#374151',
      minWidth: '40px',
      textAlign: 'right'
    },
    viewDetailsButton: {
      padding: '6px 14px',
      background: 'white',
      color: '#4f46e5',
      border: '1px solid #4f46e5',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s',
      marginTop: '12px'
    },
    explanationCard: {
      marginTop: '24px',
      padding: '20px',
      background: '#f0fdf4',
      border: '1px solid #bbf7d0',
      borderRadius: '8px'
    },
    explanationTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '15px',
      fontWeight: '600',
      color: '#166534',
      margin: '0 0 12px 0'
    },
    explanationContent: {
      fontSize: '13px',
      color: '#15803d',
      lineHeight: '1.6',
      margin: 0
    },
    bulletList: {
      margin: '8px 0 0 0',
      paddingLeft: '20px'
    },
    bulletItem: {
      marginBottom: '4px'
    },
    commitmentCard: {
      marginTop: '24px',
      padding: '20px',
      background: '#eff6ff',
      border: '1px solid #bfdbfe',
      borderRadius: '8px'
    },
    commitmentTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '15px',
      fontWeight: '600',
      color: '#1e40af',
      margin: '0 0 12px 0'
    },
    commitmentText: {
      fontSize: '13px',
      color: '#1e3a8a',
      lineHeight: '1.6',
      margin: 0
    }
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.logoSection}>
          <div style={{...styles.logo, cursor: 'pointer'}} onClick={() => navigate('/dashboard-employee')}>
            <img src={logo} alt="CollaboX Logo" style={{height: '50px'}} />
          </div>
        </div>

        <nav style={styles.nav}>
          <ul style={styles.navList}>
            <li style={styles.navItem}>
              <a href="/dashboard-employee" style={styles.navLink}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Dashboard</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="/employee-profile" style={styles.navLinkActive}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Profile</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="/my-tasks" style={styles.navLink}>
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

        <div style={styles.userProfile}>
          <div style={styles.userProfileInner}>
            <div style={styles.userAvatar}>SC</div>
            <div style={{flex: 1}}>
              <p style={styles.userName}>Sarah Chen</p>
              <p style={styles.userRole}>Product Designer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.header}>
          <h1 style={styles.title}>Your Profile</h1>
          <p style={styles.subtitle}>View your role, skills, workload and project history</p>
        </div>

        <div style={styles.profileCard}>
          {/* Profile Header */}
          <div style={styles.profileHeader}>
            <div style={styles.avatarContainer}>
              <img 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces"
                alt="Sarah Chen"
                style={styles.profileAvatarLarge}
              />
              <div style={styles.onlineIndicator}></div>
            </div>
            <div style={styles.profileInfo}>
              <h2 style={styles.profileName}>Sarah Chen</h2>
              <p style={styles.profileTitle}>Senior product designer</p>
              <div style={styles.profileMeta}>
                <div style={styles.metaItem}>
                  <svg style={{width: '16px', height: '16px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>Design & UX Department</span>
                </div>
                <div style={styles.metaItem}>
                  <svg style={{width: '16px', height: '16px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>sarah.chen@collabx.com</span>
                </div>
                <div style={styles.metaItem}>
                  <svg style={{width: '16px', height: '16px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Joined March 2021</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div style={styles.statsGrid}>
            <div style={{...styles.statCard, background: '#ede9fe'}}>
              <svg style={{width: '24px', height: '24px', margin: '0 auto 8px', color: '#7c3aed'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p style={{...styles.statValue, color: '#7c3aed'}}>24</p>
              <p style={styles.statLabel}>Active projects</p>
            </div>
            <div style={{...styles.statCard, background: '#dcfce7'}}>
              <svg style={{width: '24px', height: '24px', margin: '0 auto 8px', color: '#16a34a'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              <p style={{...styles.statValue, color: '#16a34a'}}>18</p>
              <p style={styles.statLabel}>Completed</p>
            </div>
            <div style={{...styles.statCard, background: '#fef3c7'}}>
              <svg style={{width: '24px', height: '24px', margin: '0 auto 8px', color: '#d97706'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p style={{...styles.statValue, color: '#d97706'}}>LOW</p>
              <p style={styles.statLabel}>Late Delivery</p>
            </div>
            <div style={{...styles.statCard, background: '#f3e8ff'}}>
              <svg style={{width: '24px', height: '24px', margin: '0 auto 8px', color: '#9333ea'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <p style={{...styles.statValue, color: '#9333ea'}}>98%</p>
              <p style={styles.statLabel}>Success Rate</p>
            </div>
          </div>

          {/* Skills & Role Alignment Section */}
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <h3 style={styles.sectionTitle}>✨ Skills & Role Alignment</h3>
              <button 
                style={styles.addButton}
                onMouseEnter={(e) => e.target.style.background = '#4338ca'}
                onMouseLeave={(e) => e.target.style.background = '#4f46e5'}
              >
                + Add Skill
              </button>
            </div>

            <div style={styles.skillsContainer}>
              <span style={styles.skillTag}>Figma</span>
              <span style={styles.skillTag}>UX/UI Design</span>
              <span style={styles.skillTag}>Prototyping</span>
              <span style={styles.skillTag}>Design Systems</span>
              <span style={styles.skillTag}>User Research</span>
              <span style={styles.skillTag}>Wireframing</span>
              <span style={styles.skillTag}>Sketch</span>
              <span style={styles.skillTag}>Branding</span>
            </div>
            <p style={styles.skillsNote}>
              • Skills are derived from past work history or voluntarily submitted
            </p>

            <div style={styles.divider}></div>

            <p style={{fontSize: '13px', color: '#6b7280', marginBottom: '12px', fontWeight: '500'}}>PRIMARY SKILL</p>
            <div style={styles.primaryRole}>
              <div style={styles.roleIcon}>
                <svg style={{width: '28px', height: '28px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <div style={styles.roleInfo}>
                <p style={styles.roleTitle}>Senior Product Designer</p>
                <p style={styles.roleDepartment}>Design & UX Department</p>
              </div>
            </div>

            <p style={{fontSize: '13px', color: '#6b7280', marginBottom: '12px', marginTop: '16px', fontWeight: '500'}}>SECONDARY SKILLS</p>
            <div style={styles.secondarySkills}>
              <div style={styles.secondarySkillItem}>
                <svg style={{width: '16px', height: '16px', display: 'inline', marginRight: '6px', verticalAlign: 'middle'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Similar (suitab)
              </div>
              <div style={styles.secondarySkillItem}>
                <svg style={{width: '16px', height: '16px', display: 'inline', marginRight: '6px', verticalAlign: 'middle'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Similar (suitab)
              </div>
            </div>
          </div>

          <div style={styles.divider}></div>

          {/* Skill Performance Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>🎯 SKILL PERFORMANCE</h3>
            <div style={styles.matchCard}>
              <p style={styles.matchTitle}>Project Alignment</p>
              <p style={styles.matchScore}>96%</p>
              <p style={styles.matchText}>
                Your skills and past strongly align with your current project assignments. You're well-positioned for similar opportunities.
              </p>
            </div>
          </div>

          <div style={styles.divider}></div>

          {/* Current Workload & Availability Section */}
          <div style={styles.capacitySection}>
            <h3 style={styles.sectionTitle}>📊 Current Workload & Availability</h3>
            
            <p style={{fontSize: '13px', color: '#6b7280', marginBottom: '8px', fontWeight: '500'}}>Capacity Utilization</p>
            <div style={styles.capacityBar}>
              <div style={{...styles.capacityFilled, width: '35%'}}>
                35% used
              </div>
            </div>

            <div style={styles.capacityStats}>
              <div style={styles.capacityStat}>
                <p style={{...styles.capacityValue, color: '#16a34a'}}>65%</p>
                <p style={styles.capacityLabel}>Available</p>
              </div>
              <div style={styles.capacityStat}>
                <p style={{...styles.capacityValue, color: '#d97706'}}>35%</p>
                <p style={styles.capacityLabel}>Allocated</p>
              </div>
              <div style={styles.capacityStat}>
                <p style={styles.capacityValue}>3</p>
                <p style={styles.capacityLabel}>Active projects</p>
              </div>
            </div>

            <div style={{...styles.infoBox, marginTop: '16px'}}>
              <svg style={{...styles.infoBoxIcon, width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p style={styles.infoBoxText}>
                <strong>Workload Impact</strong><br />
                Your current workload is considered healthy for your dashboard of being selected for new projects.
              </p>
            </div>
          </div>

          {/* Project History Section */}
          <div style={styles.projectHistorySection}>
            <div style={styles.sectionHeader}>
              <h3 style={styles.sectionTitle}>📁 Project History</h3>
            </div>

            <div style={styles.tabContainer}>
              <button style={styles.tabActive}>
                Ongoing projects (3)
              </button>
              <button style={styles.tab}>
                Completed projects (18)
              </button>
            </div>

            {/* Ongoing Projects */}
            <div>
              {/* Project 1 */}
              <div style={styles.projectCard}>
                <div style={styles.projectHeader}>
                  <div style={styles.projectTitleSection}>
                    <h4 style={styles.projectTitle}>Q4 Mobile App Redesign</h4>
                    <div style={styles.projectMeta}>
                      <div style={styles.projectMetaItem}>
                        <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>5 team Members</span>
                      </div>
                      <div style={styles.projectMetaItem}>
                        <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>Due: 5 - Dec 25 2025</span>
                      </div>
                    </div>
                  </div>
                  <span style={{...styles.statusBadge, background: '#dcfce7', color: '#16a34a'}}>
                    Active
                  </span>
                </div>
                <div style={styles.progressBarContainer}>
                  <div style={styles.progressBarWrapper}>
                    <div style={styles.progressBarOuter}>
                      <div style={{...styles.progressBarInner, width: '35%', background: 'linear-gradient(90deg, #8b5cf6 0%, #6366f1 100%)'}}></div>
                    </div>
                    <span style={styles.progressPercent}>35%</span>
                  </div>
                </div>
                <button 
                  style={styles.viewDetailsButton}
                  onClick={() => {
                    navigate('/project-board/1');
                    window.scrollTo(0, 0);
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#4f46e5';
                    e.target.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'white';
                    e.target.style.color = '#4f46e5';
                  }}
                >
                  View Details
                </button>
              </div>

              {/* Project 2 */}
              <div style={styles.projectCard}>
                <div style={styles.projectHeader}>
                  <div style={styles.projectTitleSection}>
                    <h4 style={styles.projectTitle}>Enterprise Dashboard Refresh</h4>
                    <div style={styles.projectMeta}>
                      <div style={styles.projectMetaItem}>
                        <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>Lead, 3 others on team</span>
                      </div>
                      <div style={styles.projectMetaItem}>
                        <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>Due: 1 - Nov 10 2025</span>
                      </div>
                      <div style={styles.projectMetaItem}>
                        <span>4 members</span>
                      </div>
                    </div>
                  </div>
                  <span style={{...styles.statusBadge, background: '#dcfce7', color: '#16a34a'}}>
                    Active
                  </span>
                </div>
                <div style={styles.progressBarContainer}>
                  <div style={styles.progressBarWrapper}>
                    <div style={styles.progressBarOuter}>
                      <div style={{...styles.progressBarInner, width: '67%', background: 'linear-gradient(90deg, #8b5cf6 0%, #6366f1 100%)'}}></div>
                    </div>
                    <span style={styles.progressPercent}>67%</span>
                  </div>
                </div>
                <button 
                  style={styles.viewDetailsButton}
                  onClick={() => {
                    navigate('/project-board/2');
                    window.scrollTo(0, 0);
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#4f46e5';
                    e.target.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'white';
                    e.target.style.color = '#4f46e5';
                  }}
                >
                  View Details
                </button>
              </div>

              {/* Project 3 */}
              <div style={styles.projectCard}>
                <div style={styles.projectHeader}>
                  <div style={styles.projectTitleSection}>
                    <h4 style={styles.projectTitle}>Enterprise Dashboard Refresh</h4>
                    <div style={styles.projectMeta}>
                      <div style={styles.projectMetaItem}>
                        <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>Solo: UX Research</span>
                      </div>
                      <div style={styles.projectMetaItem}>
                        <svg style={{width: '14px', height: '14px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>Mar 5 - Dec 25 2025</span>
                      </div>
                      <div style={styles.projectMetaItem}>
                        <span>4 members</span>
                      </div>
                    </div>
                  </div>
                  <span style={{...styles.statusBadge, background: '#dcfce7', color: '#16a34a'}}>
                    Active
                  </span>
                </div>
                <div style={styles.progressBarContainer}>
                  <div style={styles.progressBarWrapper}>
                    <div style={styles.progressBarOuter}>
                      <div style={{...styles.progressBarInner, width: '12%', background: 'linear-gradient(90deg, #8b5cf6 0%, #6366f1 100%)'}}></div>
                    </div>
                    <span style={styles.progressPercent}>12%</span>
                  </div>
                </div>
                <button 
                  style={styles.viewDetailsButton}
                  onClick={() => {
                    navigate('/project-board/3');
                    window.scrollTo(0, 0);
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#4f46e5';
                    e.target.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'white';
                    e.target.style.color = '#4f46e5';
                  }}
                >
                  View Details
                </button>
              </div>
            </div>

            {/* Understanding Team Selection */}
            <div style={{marginTop: '32px'}}>
              <h4 style={{fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '20px'}}>
                Understanding Team Selection
              </h4>

              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px'}}>
                {/* Why You Get Selected */}
                <div style={styles.explanationCard}>
                  <h4 style={styles.explanationTitle}>
                    <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Why You Get Selected
                  </h4>
                  <p style={{...styles.explanationContent, marginBottom: '12px'}}>
                    You're likely to be selected for projects that align strongly with your profile:
                  </p>
                  <ul style={{...styles.bulletList, fontSize: '13px', color: '#15803d'}}>
                    <li style={styles.bulletItem}><strong>Skill Match:</strong> Your skills align with project needs precisely</li>
                    <li style={styles.bulletItem}><strong>High Availability:</strong> Low workload means you can take on more capacity</li>
                    <li style={styles.bulletItem}><strong>Past performance:</strong> Strong track record on similar projects</li>
                    <li style={styles.bulletItem}><strong>Team Compatibility:</strong> Positive collaboration history</li>
                  </ul>
                </div>

                {/* Why You May Not Be Selected */}
                <div style={{...styles.commitmentCard, background: '#fef9c3', border: '1px solid #fde047'}}>
                  <h4 style={{...styles.commitmentTitle, color: '#854d0e'}}>
                    <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    Why You May Not Be Selected
                  </h4>
                  <p style={{...styles.commitmentText, color: '#713f12', marginBottom: '12px'}}>
                    You may not be selected for projects that don't align with your profile:
                  </p>
                  <ul style={{...styles.bulletList, fontSize: '13px', color: '#713f12'}}>
                    <li style={styles.bulletItem}><strong>High Workload:</strong> Already too heavily occupied for new projects</li>
                    <li style={styles.bulletItem}><strong>Skill Mismatch:</strong> Project needs different expertise</li>
                    <li style={styles.bulletItem}><strong>Timeless Constraints:</strong> Your availability doesn't align</li>
                    <li style={styles.bulletItem}><strong>Better Fit Available:</strong> Another employee scores higher overall</li>
                  </ul>
                </div>
              </div>

              {/* Our Commitment to Transparency */}
              <div style={styles.explanationCard}>
                <h4 style={styles.explanationTitle}>
                  <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Our Commitment to Transparency
                </h4>
                <p style={styles.explanationContent}>
                  The AI team formation system is designed to match the right people to the right projects based on objective criteria. Not being selected doesn't reflect negatively on your performance—it simply means another combination was a better fit for that specific project's needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;