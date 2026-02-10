import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';

const Status = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const applications = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      team: 'Engineering Team',
      type: 'Remote',
      status: 'Accepted',
      statusColor: '#10b981',
      statusBg: '#d1fae5',
      applied: 'Oct 24, 2024',
      match: 94,
      feedback: {
        type: 'positive',
        text: 'John showed exceptional understanding of our component architecture during the technical interview. The code challenge was clean, well-documented, and perfectly responsive. We\'re excited to have you join the team!'
      },
      manager: 'Sarah Jenkins, Engineering Lead',
      icon: '⌨️',
      iconBg: '#dbeafe'
    },
    {
      id: 2,
      title: 'Product Designer',
      team: 'Design Team',
      type: 'Hybrid',
      status: 'Under Review',
      statusColor: '#f59e0b',
      statusBg: '#fef3c7',
      applied: 'Nov 03, 2023',
      match: 78,
      feedback: null,
      manager: null,
      icon: '🎨',
      iconBg: '#f3e8ff'
    },
    {
      id: 3,
      title: 'Data Analyst',
      team: 'Analytics Team',
      type: 'Remote',
      status: 'Rejected',
      statusColor: '#ef4444',
      statusBg: '#fee2e2',
      applied: 'Oct 15, 2023',
      match: 45,
      feedback: {
        type: 'negative',
        text: 'While your statistical knowledge is impressive, we are looking for someone with more experience in Python and machine learning frameworks specifically. We encourage you to apply again in the future.'
      },
      manager: 'Sarah Jenkins, Engineering Lead',
      icon: '📊',
      iconBg: '#e0e7ff'
    },
    {
      id: 4,
      title: 'Backend Engineer',
      team: 'Platform Team',
      type: 'Remote',
      status: 'Under Review',
      statusColor: '#f59e0b',
      statusBg: '#fef3c7',
      applied: 'Nov 05, 2023',
      match: 82,
      feedback: null,
      manager: null,
      icon: '🔧',
      iconBg: '#fce7f3'
    }
  ];

  const handleConfirm = () => {
    setShowSuccessDialog(true);
  };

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
      background: '#4f46e5',
      color: 'white',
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
    settingsLabel: {
      fontSize: '11px',
      fontWeight: '600',
      color: '#9ca3af',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '8px',
      paddingLeft: '16px'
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
    chatIcon: {
      width: '40px',
      height: '40px',
      background: '#f3f4f6',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    mainContent: {
      flex: 1,
      padding: '32px',
      overflowY: 'auto'
    },
    header: {
      marginBottom: '32px'
    },
    headerTop: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '8px'
    },
    title: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#111827',
      margin: 0
    },
    subtitle: {
      fontSize: '14px',
      color: '#6b7280',
      margin: 0
    },
    searchBar: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '24px'
    },
    searchInput: {
      flex: 1,
      padding: '10px 16px 10px 40px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none',
      background: 'white',
      position: 'relative'
    },
    searchWrapper: {
      position: 'relative',
      flex: 1
    },
    searchIcon: {
      position: 'absolute',
      left: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#9ca3af',
      width: '20px',
      height: '20px'
    },
    filterButton: {
      padding: '10px 16px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      background: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: '#374151'
    },
    applicationsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    applicationCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb'
    },
    cardHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '16px',
      marginBottom: '16px'
    },
    iconContainer: {
      width: '48px',
      height: '48px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px'
    },
    cardContent: {
      flex: 1
    },
    cardTop: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: '8px'
    },
    jobInfo: {
      flex: 1
    },
    jobTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    jobMeta: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    },
    cardActions: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    confirmButton: {
      padding: '8px 20px',
      background: '#4f46e5',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    viewButton: {
      width: '36px',
      height: '36px',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    cardDetails: {
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      marginBottom: '16px'
    },
    detailItem: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    },
    detailLabel: {
      fontSize: '11px',
      fontWeight: '600',
      color: '#9ca3af',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    detailValue: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#111827'
    },
    statusBadge: {
      display: 'inline-block',
      padding: '4px 12px',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500'
    },
    matchScore: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    },
    matchText: {
      fontSize: '11px',
      fontWeight: '600',
      color: '#9ca3af',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '4px'
    },
    matchBar: {
      width: '200px',
      height: '8px',
      background: '#f3f4f6',
      borderRadius: '4px',
      overflow: 'hidden',
      position: 'relative'
    },
    matchFill: {
      height: '100%',
      background: 'linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)',
      borderRadius: '4px',
      transition: 'width 0.3s'
    },
    matchPercentage: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#4f46e5',
      marginTop: '4px'
    },
    feedbackSection: {
      background: '#f9fafb',
      borderRadius: '8px',
      padding: '16px',
      marginTop: '16px'
    },
    feedbackHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '12px'
    },
    feedbackIcon: {
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    feedbackTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    feedbackText: {
      fontSize: '14px',
      color: '#4b5563',
      lineHeight: '1.6',
      margin: '0 0 12px 0'
    },
    managerInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '13px',
      color: '#6b7280'
    },
    managerAvatar: {
      width: '24px',
      height: '24px',
      borderRadius: '50%',
      background: '#e5e7eb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '10px',
      fontWeight: '500',
      color: '#6b7280'
    },
    pagination: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: '32px',
      padding: '16px 0'
    },
    paginationText: {
      fontSize: '14px',
      color: '#6b7280'
    },
    paginationButtons: {
      display: 'flex',
      gap: '8px'
    },
    paginationButton: {
      padding: '8px 16px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      background: 'white',
      cursor: 'pointer',
      fontWeight: '500',
      color: '#374151',
      transition: 'all 0.2s'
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
    successMessage: {
      fontSize: '14px',
      color: '#6b7280',
      margin: '0 0 32px 0',
      fontWeight: '400'
    },
    okButton: {
      padding: '12px 32px',
      background: '#4f46e5',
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
              <a 
                onClick={() => navigate('/dashboard-employee')} 
                style={styles.navLink}
              >
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Dashboard</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a 
                onClick={() => navigate('/employee-profile')} 
                style={styles.navLink}
              >
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Profile</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a style={styles.navLink}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span>My tasks</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a style={styles.navLinkActive}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>Status</span>
              </a>
            </li>
          </ul>

          <div style={styles.divider}></div>

          <p style={styles.settingsLabel}>SETTINGS</p>
          <ul style={styles.navList}>
            <li style={styles.navItem}>
              <a style={styles.navLink}>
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
            <div style={styles.userAvatar}>AM</div>
            <div style={{flex: 1}}>
              <p style={styles.userName}>Alex Morgan</p>
              <p style={styles.userRole}>Developer</p>
            </div>
            <div style={styles.chatIcon}>
              <svg style={{width: '20px', height: '20px', color: '#6b7280'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.header}>
          <div style={styles.headerTop}>
            <h1 style={styles.title}>My Tasks</h1>
          </div>
          <p style={styles.subtitle}>Manage your applications and track your progress.</p>
        </div>

        <div style={styles.searchBar}>
          <div style={styles.searchWrapper}>
            <svg style={styles.searchIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
          </div>
          <button style={styles.filterButton}>
            <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </button>
        </div>

        <div style={styles.applicationsList}>
          {applications.map((app) => (
            <div key={app.id} style={styles.applicationCard}>
              <div style={styles.cardHeader}>
                <div style={{...styles.iconContainer, background: app.iconBg}}>
                  {app.icon}
                </div>
                <div style={styles.cardContent}>
                  <div style={styles.cardTop}>
                    <div style={styles.jobInfo}>
                      <h3 style={styles.jobTitle}>{app.title}</h3>
                      <p style={styles.jobMeta}>{app.team} • {app.type}</p>
                    </div>
                    <div style={styles.cardActions}>
                      {app.status === 'Accepted' && (
                        <button 
                          style={styles.confirmButton}
                          onClick={handleConfirm}
                          onMouseEnter={(e) => e.target.style.background = '#4338ca'}
                          onMouseLeave={(e) => e.target.style.background = '#4f46e5'}
                        >
                          Confirm
                        </button>
                      )}
                      <button style={styles.viewButton}>
                        <svg style={{width: '20px', height: '20px', color: '#6b7280'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div style={styles.cardDetails}>
                    <div style={styles.detailItem}>
                      <span style={styles.detailLabel}>STATUS</span>
                      <span 
                        style={{
                          ...styles.statusBadge, 
                          background: app.statusBg, 
                          color: app.statusColor
                        }}
                      >
                        {app.status}
                      </span>
                    </div>
                    <div style={styles.detailItem}>
                      <span style={styles.detailLabel}>APPLIED</span>
                      <span style={styles.detailValue}>{app.applied}</span>
                    </div>
                    <div style={{...styles.detailItem, flex: 1}}>
                      <span style={styles.detailLabel}>MATCH</span>
                      <div style={styles.matchScore}>
                        <div style={styles.matchBar}>
                          <div style={{...styles.matchFill, width: `${app.match}%`}}></div>
                        </div>
                        <span style={styles.matchPercentage}>{app.match}%</span>
                      </div>
                    </div>
                  </div>

                  {app.feedback && (
                    <div style={styles.feedbackSection}>
                      <div style={styles.feedbackHeader}>
                        <div style={{
                          ...styles.feedbackIcon,
                          background: app.feedback.type === 'positive' ? '#dcfce7' : '#fee2e2'
                        }}>
                          {app.feedback.type === 'positive' ? (
                            <svg style={{width: '12px', height: '12px', color: '#15803d'}} fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <svg style={{width: '12px', height: '12px', color: '#991b1b'}} fill="currentColor" viewBox="0 0 20 20">
                              <circle cx="10" cy="10" r="1.5" />
                            </svg>
                          )}
                        </div>
                        <h4 style={styles.feedbackTitle}>Manager Feedback</h4>
                      </div>
                      <p style={styles.feedbackText}>{app.feedback.text}</p>
                      {app.manager && (
                        <div style={styles.managerInfo}>
                          <div style={styles.managerAvatar}>
                            {app.manager.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span>{app.manager}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.pagination}>
          <p style={styles.paginationText}>Showing 1 to 4 of 12 results</p>
          <div style={styles.paginationButtons}>
            <button 
              style={styles.paginationButton}
              onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
              onMouseLeave={(e) => e.target.style.background = 'white'}
            >
              Previous
            </button>
            <button 
              style={styles.paginationButton}
              onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
              onMouseLeave={(e) => e.target.style.background = 'white'}
            >
              Next
            </button>
          </div>
        </div>
      </div>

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
            <p style={styles.successMessage}>Confirmation successful!</p>
            <button
              style={styles.okButton}
              onClick={() => {
                setShowSuccessDialog(false);
                navigate('/project-board/1');
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#4338ca';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#4f46e5';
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
};

export default Status;
