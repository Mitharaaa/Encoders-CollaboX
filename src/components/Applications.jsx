import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';

const avatarAM = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces';

const Applications = () => {
  const navigate = useNavigate();
  const [expandedProject, setExpandedProject] = useState('ai-customer-support');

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
      flexShrink: 0
    },
    headerTop: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '8px'
    },
    headerTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    },
    exportBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 16px',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    headerSubtitle: {
      fontSize: '14px',
      color: '#6b7280',
      margin: 0
    },
    searchBar: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginTop: '16px'
    },
    searchInput: {
      flex: 1,
      padding: '10px 12px 10px 40px',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      color: '#111827',
      outline: 'none',
      transition: 'border-color 0.2s'
    },
    searchIcon: {
      position: 'absolute',
      left: '12px',
      color: '#9ca3af'
    },
    filterBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 16px',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    main: {
      flex: 1,
      overflowY: 'auto',
      background: '#f9fafb'
    },
    contentWrapper: {
      display: 'flex',
      gap: '24px',
      padding: '24px 32px',
      height: 'calc(100vh - 210px)'
    },
    leftPanel: {
      flex: '0 0 600px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      overflowY: 'auto'
    },
    rightPanel: {
      flex: 1,
      background: 'white',
      borderRadius: '12px',
      border: '1px solid #e5e7eb',
      padding: '24px',
      overflowY: 'auto'
    },
    projectCard: {
      background: 'white',
      borderRadius: '12px',
      border: '1px solid #e5e7eb',
      padding: '20px',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    projectHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '16px'
    },
    projectIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    },
    projectInfo: {
      flex: 1
    },
    projectTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    projectMeta: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontSize: '13px',
      color: '#6b7280'
    },
    expandIcon: {
      color: '#9ca3af',
      transition: 'transform 0.2s'
    },
    expandIconRotated: {
      transform: 'rotate(180deg)'
    },
    applicantsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      marginTop: '16px'
    },
    applicantCard: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px',
      background: '#f9fafb',
      borderRadius: '8px',
      border: '1px solid #e5e7eb'
    },
    applicantAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    applicantInfo: {
      flex: 1
    },
    applicantName: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 2px 0'
    },
    applicantRole: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    },
    matchBadge: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '4px'
    },
    matchLabel: {
      fontSize: '11px',
      fontWeight: '500',
      color: '#6b7280',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    matchScore: {
      fontSize: '16px',
      fontWeight: '700'
    },
    statusBadge: {
      padding: '4px 12px',
      borderRadius: '6px',
      fontSize: '12px',
      fontWeight: '500'
    },
    applicantActions: {
      display: 'flex',
      gap: '8px',
      marginTop: '12px',
      paddingTop: '12px',
      borderTop: '1px solid #e5e7eb'
    },
    detailsBtn: {
      flex: 1,
      padding: '8px 16px',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      color: '#374151',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    rejectBtn: {
      flex: 1,
      padding: '8px 16px',
      background: 'white',
      border: '1px solid #fee2e2',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      color: '#dc2626',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    approveBtn: {
      flex: 1,
      padding: '8px 16px',
      background: '#10b981',
      border: 'none',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    viewAllLink: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      padding: '12px',
      fontSize: '13px',
      fontWeight: '500',
      color: '#6366f1',
      textAlign: 'center',
      cursor: 'pointer',
      background: '#f9fafb',
      borderRadius: '8px',
      border: '1px solid #e5e7eb',
      justifyContent: 'center',
      transition: 'all 0.2s'
    },
    resumeHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '24px',
      paddingBottom: '16px',
      borderBottom: '1px solid #e5e7eb'
    },
    resumeIcon: {
      width: '40px',
      height: '40px',
      background: '#fee2e2',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#dc2626'
    },
    resumeInfo: {
      flex: 1
    },
    resumeTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    resumeMeta: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0
    },
    resumeActions: {
      display: 'flex',
      gap: '8px'
    },
    zoomBtn: {
      padding: '8px',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '6px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#6b7280'
    },
    printBtn: {
      padding: '8px',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '6px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#6b7280'
    },
    downloadBtn: {
      padding: '8px 16px',
      background: '#6366f1',
      border: 'none',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      color: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    resumeContent: {
      background: 'white'
    },
    resumeName: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#111827',
      margin: '0 0 4px 0',
      textAlign: 'center',
      letterSpacing: '0.5px'
    },
    resumeJobTitle: {
      fontSize: '14px',
      color: '#6b7280',
      margin: '0 0 12px 0',
      textAlign: 'center'
    },
    resumeContact: {
      display: 'flex',
      justifyContent: 'center',
      gap: '24px',
      fontSize: '12px',
      color: '#6b7280',
      marginBottom: '24px',
      paddingBottom: '20px',
      borderBottom: '2px solid #111827'
    },
    sectionTitle: {
      fontSize: '12px',
      fontWeight: '700',
      color: '#111827',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      margin: '24px 0 12px 0'
    },
    resumeText: {
      fontSize: '13px',
      lineHeight: '1.6',
      color: '#374151',
      margin: 0
    },
    experienceItem: {
      marginBottom: '20px'
    },
    experienceHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: '4px'
    },
    experienceTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    experienceDate: {
      fontSize: '12px',
      color: '#6b7280'
    },
    experienceCompany: {
      fontSize: '13px',
      color: '#6b7280',
      margin: '0 0 8px 0'
    },
    experienceList: {
      margin: '0',
      paddingLeft: '20px',
      fontSize: '13px',
      lineHeight: '1.6',
      color: '#374151'
    },
    experienceListItem: {
      marginBottom: '4px'
    },
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '16px',
      marginTop: '12px'
    },
    skillCategory: {
      marginBottom: '8px'
    },
    skillCategoryTitle: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 6px 0'
    },
    skillList: {
      fontSize: '13px',
      color: '#374151',
      margin: 0,
      lineHeight: '1.5'
    },
    educationItem: {
      marginBottom: '16px'
    },
    degreeTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 2px 0'
    },
    schoolName: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    },
    certificationList: {
      margin: '12px 0 0 0',
      paddingLeft: '16px',
      fontSize: '13px',
      lineHeight: '1.6',
      color: '#374151'
    },
    resumeFooter: {
      marginTop: '32px',
      paddingTop: '20px',
      borderTop: '1px solid #e5e7eb',
      display: 'flex',
      gap: '12px'
    },
    addNoteBtn: {
      flex: 1,
      padding: '12px 20px',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
    },
    scheduleBtn: {
      flex: 1,
      padding: '12px 20px',
      background: '#6366f1',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      color: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
    }
  };

  const projects = [
    {
      id: 'ai-customer-support',
      title: 'AI Customer Support Bot',
      department: 'Engineering',
      applicationsCount: 12,
      icon: '🤖',
      iconBg: '#dbeafe',
      applicants: [
        {
          name: 'Sarah Jenkins',
          role: 'Lead UI Engineer',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces',
          match: 94,
          status: 'Shortlisted'
        },
        {
          name: 'Michael Chen',
          role: 'ML Engineer',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces',
          match: 78,
          status: 'Review'
        },
        {
          name: 'James Wilson',
          role: 'Backend Developer',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces',
          match: 88,
          status: 'New'
        }
      ]
    },
    {
      id: 'hr-portal',
      title: 'HR Portal Redesign',
      department: 'HR Department',
      applicationsCount: 5,
      icon: '🏢',
      iconBg: '#f3e8ff',
      applicants: []
    }
  ];

  const selectedApplicant = projects[0].applicants[0];

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarLogo}>
          <div style={{...styles.logoContainer, cursor: 'pointer'}} onClick={() => navigate('/dashboard')}>
            <img src={logo} alt="CollaboX Logo" style={{height: '50px'}} />
          </div>
        </div>

        <nav style={styles.nav}>
          <ul style={styles.navList}>
            <li style={styles.navItem}>
              <div
                style={styles.navLink}
                onClick={() => navigate('/dashboard')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Dashboard
              </div>
            </li>
            <li style={styles.navItem}>
              <div
                style={{...styles.navLink, ...styles.navLinkActive}}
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Employees
              </div>
            </li>
          </ul>

          <div style={styles.settingsSection}>
            <div style={styles.settingsLabel}>Settings</div>
            <ul style={styles.navList}>
              <li style={styles.navItem}>
                <div style={styles.navLink}>
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Preferences
                </div>
              </li>
            </ul>
          </div>
        </nav>

        <div style={styles.userProfile}>
          <div style={styles.profileContainer}>
            <img src={avatarAM} alt="Alex Morgan" style={styles.avatar} />
            <div style={styles.profileInfo}>
              <p style={styles.profileName}>Alex Morgan</p>
              <p style={styles.profileRole}>Engineering Lead</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.headerTop}>
            <h1 style={styles.headerTitle}>Project Applications</h1>
            <button style={styles.exportBtn}>
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export
            </button>
          </div>
          <p style={styles.headerSubtitle}>Review and manage employee applications by project</p>
          
          <div style={styles.searchBar}>
            <div style={{position: 'relative', flex: 1}}>
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={styles.searchIcon}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by employee name, role, or project..."
                style={styles.searchInput}
              />
            </div>
            <button style={styles.filterBtn}>
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filters
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main style={styles.main}>
          <div style={styles.contentWrapper}>
            {/* Left Panel - Projects List */}
            <div style={styles.leftPanel}>
              {projects.map((project) => (
                <div
                  key={project.id}
                  style={styles.projectCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={styles.projectHeader}>
                    <div style={{...styles.projectIcon, background: project.iconBg}}>
                      <span style={{fontSize: '20px'}}>{project.icon}</span>
                    </div>
                    <div style={styles.projectInfo}>
                      <h3 style={styles.projectTitle}>{project.title}</h3>
                      <div style={styles.projectMeta}>
                        <span>📁 {project.department}</span>
                        <span>•</span>
                        <span>{project.applicationsCount} Applications</span>
                      </div>
                    </div>
                    <div
                      style={{
                        ...styles.expandIcon,
                        ...(expandedProject === project.id ? styles.expandIconRotated : {})
                      }}
                      onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                    >
                      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {expandedProject === project.id && project.applicants.length > 0 && (
                    <div style={styles.applicantsList}>
                      {project.applicants.map((applicant, index) => (
                        <div key={index} style={styles.applicantCard}>
                          <img src={applicant.avatar} alt={applicant.name} style={styles.applicantAvatar} />
                          <div style={styles.applicantInfo}>
                            <h4 style={styles.applicantName}>{applicant.name}</h4>
                            <p style={styles.applicantRole}>{applicant.role}</p>
                          </div>
                          <div style={styles.matchBadge}>
                            <span style={styles.matchLabel}>MATCH</span>
                            <span style={{...styles.matchScore, color: applicant.match >= 90 ? '#6366f1' : applicant.match >= 80 ? '#f59e0b' : '#10b981'}}>
                              {applicant.match}%
                            </span>
                          </div>
                          <div style={{
                            ...styles.statusBadge,
                            background: applicant.status === 'Shortlisted' ? '#dbeafe' : applicant.status === 'New' ? '#dcfce7' : '#fef3c7',
                            color: applicant.status === 'Shortlisted' ? '#3b82f6' : applicant.status === 'New' ? '#16a34a' : '#ca8a04'
                          }}>
                            {applicant.status}
                          </div>
                          <div style={{width: '100%'}}>
                            <div style={styles.applicantActions}>
                              <button style={styles.detailsBtn}
                                onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                              >
                                👁️ Details
                              </button>
                              <button style={styles.rejectBtn}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.background = '#fee2e2';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.background = 'white';
                                }}
                              >
                                ✕ Reject
                              </button>
                              <button style={styles.approveBtn}
                                onMouseEnter={(e) => e.currentTarget.style.background = '#059669'}
                                onMouseLeave={(e) => e.currentTarget.style.background = '#10b981'}
                              >
                                ✓ Approve
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div style={styles.viewAllLink}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#eef2ff'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#f9fafb'}
                      >
                        View all {project.applicationsCount} applications
                        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Panel - Resume Preview */}
            <div style={styles.rightPanel}>
              <div style={styles.resumeHeader}>
                <div style={styles.resumeIcon}>
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div style={styles.resumeInfo}>
                  <h3 style={styles.resumeTitle}>Sarah_Jenkins_Resume.pdf</h3>
                  <p style={styles.resumeMeta}>2.4 MB • Uploaded 2h ago</p>
                </div>
                <div style={styles.resumeActions}>
                  <button style={styles.zoomBtn}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                    </svg>
                  </button>
                  <button style={styles.zoomBtn}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
                    </svg>
                  </button>
                  <button style={styles.printBtn}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                  </button>
                  <button style={styles.downloadBtn}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#4f46e5'}
                    onMouseLeave={(e) => e.currentTarget.style.background = '#6366f1'}
                  >
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download
                  </button>
                </div>
              </div>

              <div style={styles.resumeContent}>
                <h1 style={styles.resumeName}>SARAH JENKINS</h1>
                <p style={styles.resumeJobTitle}>Senior Frontend Developer</p>
                <div style={styles.resumeContact}>
                  <span>✉️ sarah.j@email.com</span>
                  <span>📱 +1 234 567 8900</span>
                  <span>📍 San Francisco, CA</span>
                </div>

                <h2 style={styles.sectionTitle}>PROFESSIONAL SUMMARY</h2>
                <p style={styles.resumeText}>
                  Experienced frontend developer with 8+ years of expertise in building scalable web applications using React, TypeScript, and modern CSS frameworks. Proven track record of leading UI/UX initiatives and mentoring junior developers. Passionate about creating accessible, performant, and user-centric interfaces.
                </p>

                <h2 style={styles.sectionTitle}>EXPERIENCE</h2>
                <div style={styles.experienceItem}>
                  <div style={styles.experienceHeader}>
                    <h3 style={styles.experienceTitle}>Senior Frontend Developer</h3>
                    <span style={styles.experienceDate}>2020 - Present</span>
                  </div>
                  <p style={styles.experienceCompany}>TechCorp Inc. • San Francisco, CA</p>
                  <ul style={styles.experienceList}>
                    <li style={styles.experienceListItem}>Led development of customer-facing dashboard serving 100K+ users</li>
                    <li style={styles.experienceListItem}>Improved application performance by 40% through code optimization</li>
                    <li style={styles.experienceListItem}>Mentored team of 5 junior developers on best practices</li>
                  </ul>
                </div>

                <div style={styles.experienceItem}>
                  <div style={styles.experienceHeader}>
                    <h3 style={styles.experienceTitle}>Frontend Developer</h3>
                    <span style={styles.experienceDate}>2018 - 2020</span>
                  </div>
                  <p style={styles.experienceCompany}>StartupXYZ • Remote</p>
                  <ul style={styles.experienceList}>
                    <li style={styles.experienceListItem}>Built responsive web applications using React and Redux</li>
                    <li style={styles.experienceListItem}>Collaborated with design team to implement pixel-perfect UIs</li>
                    <li style={styles.experienceListItem}>Implemented automated testing with Jest and Cypress</li>
                  </ul>
                </div>

                <h2 style={styles.sectionTitle}>TECHNICAL SKILLS</h2>
                <div style={styles.skillsGrid}>
                  <div style={styles.skillCategory}>
                    <h4 style={styles.skillCategoryTitle}>Frontend</h4>
                    <p style={styles.skillList}>React, TypeScript, Next.js, Tailwind CSS</p>
                  </div>
                  <div style={styles.skillCategory}>
                    <h4 style={styles.skillCategoryTitle}>Tools</h4>
                    <p style={styles.skillList}>Git, Webpack, Figma, Storybook</p>
                  </div>
                  <div style={styles.skillCategory}>
                    <h4 style={styles.skillCategoryTitle}>Testing</h4>
                    <p style={styles.skillList}>Jest, Cypress, React Testing Library</p>
                  </div>
                  <div style={styles.skillCategory}>
                    <h4 style={styles.skillCategoryTitle}>Other</h4>
                    <p style={styles.skillList}>GraphQL, REST APIs, Agile/Scrum</p>
                  </div>
                </div>

                <h2 style={styles.sectionTitle}>EDUCATION</h2>
                <div style={styles.educationItem}>
                  <h3 style={styles.degreeTitle}>B.S. Computer Science</h3>
                  <p style={styles.schoolName}>University of California, Berkeley</p>
                  <span style={styles.experienceDate}>2014 - 2018</span>
                </div>

                <h2 style={styles.sectionTitle}>CERTIFICATIONS</h2>
                <ul style={styles.certificationList}>
                  <li>• AWS Certified Developer - Associate (2022)</li>
                  <li>• Google UX Design Professional Certificate (2021)</li>
                </ul>
              </div>

              <div style={styles.resumeFooter}>
                <button style={styles.addNoteBtn}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                  Add Note
                </button>
                <button style={styles.scheduleBtn}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#4f46e5'}
                  onMouseLeave={(e) => e.currentTarget.style.background = '#6366f1'}
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Schedule Interview
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Applications;
