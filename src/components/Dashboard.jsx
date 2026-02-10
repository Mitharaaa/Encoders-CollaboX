import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';
const avatarSJ = 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=3b82f6&color=fff';

const Dashboard = () => {
  const navigate = useNavigate();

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
      gap: '8px'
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
      justifyContent: 'space-between',
      boxSizing: 'border-box'
    },
    headerContent: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%'
    },
    headerTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    },
    headerActions: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    notificationBtn: {
      position: 'relative',
      padding: '8px',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: '#6b7280',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    notificationDot: {
      position: 'absolute',
      top: '6px',
      right: '6px',
      width: '8px',
      height: '8px',
      background: '#ef4444',
      borderRadius: '50%'
    },
    newProjectBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 16px',
      background: '#6366f1',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    main: {
      padding: '32px',
      overflowY: 'auto',
      flex: 1
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '24px',
      marginBottom: '32px'
    },
    statCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #f3f4f6'
    },
    statCardContent: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between'
    },
    statInfo: {
      flex: 1
    },
    statTitle: {
      fontSize: '14px',
      color: '#6b7280',
      margin: '0 0 8px 0'
    },
    statValue: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    statChange: {
      fontSize: '13px',
      color: '#10b981',
      display: 'flex',
      alignItems: 'center',
      gap: '4px'
    },
    statIcon: {
      width: '48px',
      height: '48px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    },
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '24px',
      marginBottom: '32px'
    },
    card: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #f3f4f6'
    },
    cardHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '20px'
    },
    cardTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    viewAllBtn: {
      padding: '6px 12px',
      background: 'transparent',
      border: '1px solid #e5e7eb',
      borderRadius: '6px',
      fontSize: '13px',
      color: '#6b7280',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    deadlineList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    },
    deadlineItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px',
      borderRadius: '8px',
      transition: 'background 0.2s'
    },
    deadlineIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    },
    deadlineInfo: {
      flex: 1,
      minWidth: 0
    },
    deadlineTitle: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#111827',
      margin: '0 0 4px 0',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    deadlineDept: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0
    },
    priorityBadge: {
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: '500',
      flexShrink: 0
    },
    meetingList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    meetingItem: {
      padding: '16px',
      border: '1px solid #f3f4f6',
      borderRadius: '10px',
      transition: 'box-shadow 0.2s'
    },
    meetingHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '12px'
    },
    meetingTitle: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#111827',
      margin: 0
    },
    statusBadge: {
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: '500'
    },
    meetingTime: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '13px',
      color: '#6b7280',
      marginBottom: '12px'
    },
    meetingFooter: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    avatarGroup: {
      display: 'flex',
      alignItems: 'center'
    },
    avatarCircle: {
      width: '28px',
      height: '28px',
      borderRadius: '50%',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      border: '2px solid white'
    },
    teamLabel: {
      fontSize: '12px',
      color: '#6b7280'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    tableHead: {
      borderBottom: '1px solid #e5e7eb'
    },
    th: {
      padding: '12px',
      textAlign: 'left',
      fontSize: '12px',
      fontWeight: '500',
      color: '#6b7280',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    td: {
      padding: '16px 12px',
      borderBottom: '1px solid #f3f4f6'
    },
    projectName: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#111827'
    },
    projectStatus: {
      display: 'inline-block',
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500'
    },
    lastUpdated: {
      fontSize: '13px',
      color: '#6b7280'
    },
    actionBtn: {
      padding: '6px',
      background: 'transparent',
      border: 'none',
      color: '#6b7280',
      cursor: 'pointer',
      borderRadius: '6px',
      transition: 'background 0.2s'
    }
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarLogo}>
          <div style={{...styles.logoContainer, cursor: 'pointer'}} onClick={() => navigate('/dashboard-employee')}>
            <img src={logo} alt="CollaboX Logo" style={{height: '50px'}} />
           </div>
        </div>

        <nav style={styles.nav}>
          <ul style={styles.navList}>
            <li style={styles.navItem}>
              <div style={{...styles.navLink, ...styles.navLinkActive}}>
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
              <div 
                style={styles.navLink}
                onClick={() => navigate('/team-formation')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Team Formation
              </div>
            </li>
            <li style={styles.navItem}>
              <div 
                style={styles.navLink}
                onClick={() => navigate('/teams')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Teams
              </div>
            </li>
            <li style={styles.navItem}>
              <div 
                style={styles.navLink}
                onClick={() => navigate('/employees')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Employees
              </div>
            </li>
            
            <div style={styles.settingsSection}>
              <div style={styles.settingsLabel}>Settings</div>
              <li style={styles.navItem}>
                <div style={styles.navLink}>
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Preferences
                </div>
              </li>
            </div>
          </ul>
        </nav>

        <div style={styles.userProfile}>
          <div style={styles.profileContainer}>
            <img src={avatarSJ} alt="Sarah Johnson" style={styles.avatar} />
            <div style={styles.profileInfo}>
              <p style={styles.profileName}>Sarah Johnson</p>
              <p style={styles.profileRole}>Project Manager</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.headerContent}>
            <h1 style={styles.headerTitle}>Dashboard</h1>
            <div style={styles.headerActions}>
              <button style={styles.notificationBtn}>
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <div style={styles.notificationDot}></div>
              </button>
              <button 
                style={styles.newProjectBtn}
                onClick={() => navigate('/team-formation')}
                onMouseEnter={(e) => e.target.style.background = '#5558e3'}
                onMouseLeave={(e) => e.target.style.background = '#6366f1'}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Project
              </button>
            </div>
          </div>
        </header>

        {/* Main */}
        <main style={styles.main}>
          {/* Stats Grid */}
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statCardContent}>
                <div style={styles.statInfo}>
                  <p style={styles.statTitle}>Active Projects</p>
                  <h3 style={styles.statValue}>24</h3>
                  <div style={styles.statChange}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    12% from last month
                  </div>
                </div>
                <div style={{...styles.statIcon, background: '#dbeafe', color: '#3b82f6'}}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statCardContent}>
                <div style={styles.statInfo}>
                  <p style={styles.statTitle}>Team Members</p>
                  <h3 style={styles.statValue}>156</h3>
                  <div style={styles.statChange}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    8% from last month
                  </div>
                </div>
                <div style={{...styles.statIcon, background: '#d1fae5', color: '#10b981'}}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statCardContent}>
                <div style={styles.statInfo}>
                  <p style={styles.statTitle}>Completion Rate</p>
                  <h3 style={styles.statValue}>94%</h3>
                  <div style={styles.statChange}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    3% from last month
                  </div>
                </div>
                <div style={{...styles.statIcon, background: '#fef3c7', color: '#f59e0b'}}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.contentGrid}>
            {/* Upcoming Deadlines */}
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <h2 style={styles.cardTitle}>Upcoming Deadlines</h2>
                <button 
                  style={styles.viewAllBtn}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#f9fafb';
                    e.target.style.borderColor = '#6366f1';
                    e.target.style.color = '#6366f1';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.color = '#6b7280';
                  }}
                >
                  View All
                </button>
              </div>
              <div style={styles.deadlineList}>
                {/* Deadline 1 */}
                <div 
                  style={styles.deadlineItem}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{...styles.deadlineIcon, background: '#fee2e2', color: '#ef4444'}}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div style={styles.deadlineInfo}>
                    <h4 style={styles.deadlineTitle}>Mobile App Beta Launch</h4>
                    <p style={styles.deadlineDept}>Development | Due: Jan 15th</p>
                  </div>
                  <span style={{...styles.priorityBadge, background: '#fee2e2', color: '#dc2626'}}>
                    High
                  </span>
                </div>

                {/* Deadline 2 */}
                <div 
                  style={styles.deadlineItem}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{...styles.deadlineIcon, background: '#dbeafe', color: '#3b82f6'}}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div style={styles.deadlineInfo}>
                    <h4 style={styles.deadlineTitle}>Q4 Financial Report</h4>
                    <p style={styles.deadlineDept}>Finance | Due: Jan 16th 11:00</p>
                  </div>
                  <span style={{...styles.priorityBadge, background: '#fee2e2', color: '#dc2626'}}>
                    High
                  </span>
                </div>

                {/* Deadline 3 */}
                <div 
                  style={styles.deadlineItem}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{...styles.deadlineIcon, background: '#e0e7ff', color: '#6366f1'}}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div style={styles.deadlineInfo}>
                    <h4 style={styles.deadlineTitle}>User Research Analysis</h4>
                    <p style={styles.deadlineDept}>UX Team | Due: Jan 17th, 4:00</p>
                  </div>
                  <span style={{...styles.priorityBadge, background: '#fef9c3', color: '#eab308'}}>
                    Medium
                  </span>
                </div>

                {/* Deadline 4 */}
                <div 
                  style={styles.deadlineItem}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{...styles.deadlineIcon, background: '#fff7ed', color: '#f97316'}}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </div>
                  <div style={styles.deadlineInfo}>
                    <h4 style={styles.deadlineTitle}>Team Capacity Planning</h4>
                    <p style={styles.deadlineDept}>HR | Due: Jan 18th, 2:00</p>
                  </div>
                  <span style={{...styles.priorityBadge, background: '#fef9c3', color: '#eab308'}}>
                    Medium
                  </span>
                </div>

                {/* Deadline 5 */}
                <div 
                  style={styles.deadlineItem}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{...styles.deadlineIcon, background: '#eff6ff', color: '#3b82f6'}}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div style={styles.deadlineInfo}>
                    <h4 style={styles.deadlineTitle}>Marketing Copy Review</h4>
                    <p style={styles.deadlineDept}>Wednesday | 1:00-Feb 2</p>
                  </div>
                  <span style={{...styles.priorityBadge, background: '#dbeafe', color: '#3b82f6'}}>
                    Low
                  </span>
                </div>
              </div>
            </div>

            {/* Meetings */}
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <h2 style={styles.cardTitle}>Meetings & Stakeholder Updates</h2>
                <button style={styles.viewAllBtn}>Calendar</button>
              </div>
              <div style={styles.meetingList}>
                {/* Meeting 1 */}
                <div 
                  style={styles.meetingItem}
                  onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                >
                  <div style={styles.meetingHeader}>
                    <h4 style={styles.meetingTitle}>Product Roadmap Sync</h4>
                    <span style={{...styles.statusBadge, background: '#f3e8ff', color: '#a855f7'}}>
                      Discussion
                    </span>
                  </div>
                  <div style={styles.meetingTime}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Today, 2:00 PM - 3:00 PM</span>
                  </div>
                  <div style={styles.meetingFooter}>
                    <div style={styles.avatarGroup}>
                      <div style={{...styles.avatarCircle, backgroundImage: 'url(https://i.pravatar.cc/150?img=1)'}}></div>
                      <div style={{...styles.avatarCircle, marginLeft: '-8px', backgroundImage: 'url(https://i.pravatar.cc/150?img=3)'}}></div>
                      <div style={{...styles.avatarCircle, marginLeft: '-8px', backgroundImage: 'url(https://i.pravatar.cc/150?img=2)'}}></div>
                    </div>
                  </div>
                </div>

                {/* Meeting 2 */}
                <div 
                  style={styles.meetingItem}
                  onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                >
                  <div style={styles.meetingHeader}>
                    <h4 style={styles.meetingTitle}>Q4 Budget Approval</h4>
                    <span style={{...styles.statusBadge, background: '#d1fae5', color: '#10b981'}}>
                      Approval
                    </span>
                  </div>
                  <div style={styles.meetingTime}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Tomorrow, 10:00 AM</span>
                  </div>
                  <div style={styles.meetingFooter}>
                    <div style={styles.avatarGroup}>
                      <div style={{...styles.avatarCircle, backgroundImage: 'url(https://i.pravatar.cc/150?img=4)'}}></div>
                      <div style={{...styles.avatarCircle, marginLeft: '-8px', backgroundImage: 'url(https://i.pravatar.cc/150?img=5)'}}></div>
                    </div>
                    <span style={styles.teamLabel}>Finance Leads</span>
                  </div>
                </div>

                {/* Meeting 3 */}
                <div 
                  style={styles.meetingItem}
                  onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                >
                  <div style={styles.meetingHeader}>
                    <h4 style={styles.meetingTitle}>Client Stakeholder Update</h4>
                    <span style={{...styles.statusBadge, background: '#dbeafe', color: '#3b82f6'}}>
                      Review
                    </span>
                  </div>
                  <div style={styles.meetingTime}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Oct 25, 11:30 AM</span>
                  </div>
                  <div style={styles.meetingFooter}>
                    <div style={styles.avatarGroup}>
                      <div style={{...styles.avatarCircle, backgroundImage: 'url(https://i.pravatar.cc/150?img=6)'}}></div>
                    </div>
                    <span style={styles.teamLabel}>Client1 (Client)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Project Activity */}
          <div style={styles.card}>
            <h2 style={{...styles.cardTitle, marginBottom: '16px'}}>Recent Project Activity</h2>
            <div style={{overflowX: 'auto'}}>
              <table style={styles.table}>
                <thead style={styles.tableHead}>
                  <tr>
                    <th style={styles.th}>Project</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Last Updated</th>
                    <th style={styles.th}>Team</th>
                    <th style={{...styles.th, textAlign: 'center'}}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={styles.td}>
                      <span style={styles.projectName}>Website Redesign</span>
                    </td>
                    <td style={styles.td}>
                      <span style={{...styles.projectStatus, background: '#d1fae5', color: '#10b981'}}>
                        Active
                      </span>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.lastUpdated}>7 hours ago</span>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.avatarGroup}>
                        <div style={{...styles.avatarCircle, backgroundImage: 'url(https://i.pravatar.cc/150?img=7)'}}></div>
                        <div style={{...styles.avatarCircle, marginLeft: '-8px', backgroundImage: 'url(https://i.pravatar.cc/150?img=8)'}}></div>
                        <div style={{...styles.avatarCircle, marginLeft: '-8px', backgroundImage: 'url(https://i.pravatar.cc/150?img=9)'}}></div>
                      </div>
                    </td>
                    <td style={{...styles.td, textAlign: 'center'}}>
                      <button style={styles.actionBtn}>
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td style={styles.td}>
                      <span style={styles.projectName}>Mobile App Launch</span>
                    </td>
                    <td style={styles.td}>
                      <span style={{...styles.projectStatus, background: '#ffedd5', color: '#f97316'}}>
                        Paused
                      </span>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.lastUpdated}>Yesterday</span>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.avatarGroup}>
                        <div style={{...styles.avatarCircle, backgroundImage: 'url(https://i.pravatar.cc/150?img=10)'}}></div>
                        <div style={{...styles.avatarCircle, marginLeft: '-8px', backgroundImage: 'url(https://i.pravatar.cc/150?img=11)'}}></div>
                      </div>
                    </td>
                    <td style={{...styles.td, textAlign: 'center'}}>
                      <button style={styles.actionBtn}>
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;