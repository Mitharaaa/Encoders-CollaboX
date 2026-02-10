import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';
// Professional profile image - using real human photo
const avatarJA = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces';

const Teams = () => {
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
      gap: '8px',
      cursor: 'pointer'
    },
    logoIcon: {
      width: '32px',
      height: '32px',
      background: '#6366f1',
      borderRadius: '8px',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '2px',
      padding: '6px'
    },
    logoDot: {
      width: '100%',
      height: '100%',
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
    iconBtn: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      color: '#6b7280',
      padding: '4px'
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
    pageTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    newTeamButton: {
      padding: '10px 20px',
      background: '#6366f1',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.2s'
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
      padding: '24px',
      borderRadius: '12px',
      border: '1px solid #e5e7eb',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    },
    statIcon: {
      width: '48px',
      height: '48px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '16px'
    },
    statNumber: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    statLabel: {
      fontSize: '14px',
      color: '#6b7280',
      margin: '0 0 4px 0'
    },
    statChange: {
      fontSize: '13px',
      color: '#10b981',
      margin: 0
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 20px 0'
    },
    teamCard: {
      background: 'white',
      padding: '24px',
      borderRadius: '12px',
      border: '1px solid #e5e7eb',
      marginBottom: '16px',
      transition: 'all 0.2s',
      cursor: 'pointer'
    },
    teamHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: '16px'
    },
    teamInfo: {
      flex: 1
    },
    teamTitleRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '8px'
    },
    teamName: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    statusBadge: {
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500'
    },
    activeBadge: {
      background: '#d1fae5',
      color: '#065f46'
    },
    progressBadge: {
      background: '#dbeafe',
      color: '#1e40af'
    },
    completedBadge: {
      background: '#f3f4f6',
      color: '#374151'
    },
    teamProject: {
      fontSize: '13px',
      color: '#6b7280',
      margin: '0 0 12px 0'
    },
    teamMeta: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      fontSize: '13px',
      color: '#6b7280'
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    teamFooter: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: '16px',
      borderTop: '1px solid #f3f4f6'
    },
    memberAvatars: {
      display: 'flex',
      alignItems: 'center'
    },
    memberAvatar: {
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      border: '2px solid white',
      marginLeft: '-8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: '600',
      color: 'white'
    },
    memberCount: {
      fontSize: '13px',
      color: '#6b7280',
      marginLeft: '8px'
    },
    techTags: {
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap'
    },
    techTag: {
      padding: '4px 10px',
      background: '#f3f4f6',
      borderRadius: '4px',
      fontSize: '12px',
      color: '#374151',
      fontWeight: '500'
    },
    menuButton: {
      width: '32px',
      height: '32px',
      borderRadius: '6px',
      border: '1px solid #e5e7eb',
      background: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#6b7280'
    }
  };

  const teams = [
    {
      name: 'Frontend Development Team',
      id: 1,
      project: 'Project: E-Commerce Platform Redesign',
      status: 'Active',
      statusType: 'active',
      teamLead: 'Sarah Johnson',
      deadline: 'Dec 15, 2024',
      members: 5,
      avatars: [
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=faces'
      ],
      tags: ['React', 'TypeScript', 'Figma', 'UI/UX']
    },
    {
      name: 'Backend Infrastructure Team',
      id: 2,
      project: 'Project: API Microservices Migration',
      status: 'In Progress',
      statusType: 'progress',
      teamLead: 'Michael Chen',
      deadline: 'Jan 20, 2025',
      members: 4,
      avatars: [
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=faces'
      ],
      tags: ['Node.js', 'Docker', 'AWS', 'Backend']
    },
    {
      name: 'Mobile App Development Team',
      id: 3,
      project: 'Project: iOS & Android Customer App',
      status: 'Completed',
      statusType: 'completed',
      teamLead: 'Emily Rodriguez',
      deadline: 'Nov 30, 2024',
      members: 4,
      avatars: [
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=faces'
      ],
      tags: ['React Native', 'Swift', 'Kotlin', 'Mobile']
    },
    {
      name: 'DevOps & Security Team',
      id: 4,
      project: 'Project: Infrastructure Security Audit',
      status: 'Active',
      statusType: 'active',
      teamLead: 'Dave Kim',
      deadline: 'Dec 31, 2024',
      members: 3,
      avatars: [
        'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&h=400&fit=crop&crop=faces',
        'https://images.unsplash.com/photo-1557862921-37829c790f19?w=400&h=400&fit=crop&crop=faces'
      ],
      tags: ['Security', 'Kubernetes', 'Terraform', 'DevOps']
    }
  ];

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        {/* Logo */}
        <div style={styles.sidebarLogo}>
          <div style={styles.logoContainer} onClick={() => navigate('/')}>
            <img src={logo} alt="CollaboX Logo" style={{height: '50px'}} />
          </div>
        </div>

        {/* Navigation */}
        <nav style={styles.nav}>
          <ul style={styles.navList}>
            <li style={styles.navItem}>
              <div 
                style={styles.navLink}
                onClick={() => navigate('/dashboard')}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f3f4f6'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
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
                onMouseEnter={(e) => e.currentTarget.style.background = '#f3f4f6'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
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
                onMouseEnter={(e) => e.currentTarget.style.background = '#f3f4f6'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Team Formation
              </div>
            </li>
            <li style={styles.navItem}>
              <div 
                style={{...styles.navLink, ...styles.navLinkActive}}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Teams
              </div>
            </li>
            <li style={styles.navItem}>
              <div 
                style={styles.navLink} onClick={() => navigate("/employees")}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f3f4f6'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Employees
              </div>
            </li>
          </ul>

          {/* Settings Section */}
          <div style={styles.settingsSection}>
            <p style={styles.settingsLabel}>SETTINGS</p>
            <ul style={styles.navList}>
              <li style={styles.navItem}>
                <div 
                  style={styles.navLink}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f3f4f6'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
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

        {/* User Profile */}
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
          <h1 style={styles.pageTitle}>Teams</h1>
          <button 
            style={styles.newTeamButton}
            onClick={() => navigate('/team-formation')}
            onMouseEnter={(e) => e.target.style.background = '#4f46e5'}
            onMouseLeave={(e) => e.target.style.background = '#6366f1'}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Team
          </button>
        </header>

        {/* Main */}
        <main style={styles.main}>
          {/* Stats Cards */}
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={{...styles.statIcon, background: '#dbeafe'}}>
                <svg width="24" height="24" fill="none" stroke="#3b82f6" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 style={styles.statNumber}>4</h3>
              <p style={styles.statLabel}>Total Teams</p>
              <p style={styles.statChange}>In past month</p>
            </div>

            <div style={styles.statCard}>
              <div style={{...styles.statIcon, background: '#d1fae5'}}>
                <svg width="24" height="24" fill="none" stroke="#10b981" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 style={styles.statNumber}>3</h3>
              <p style={styles.statLabel}>Active Teams</p>
              <p style={styles.statChange}>Currently working</p>
            </div>

            <div style={styles.statCard}>
              <div style={{...styles.statIcon, background: '#f3f4f6'}}>
                <svg width="24" height="24" fill="none" stroke="#6b7280" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 style={styles.statNumber}>1</h3>
              <p style={styles.statLabel}>Idle / Available</p>
              <p style={styles.statChange}>Ready for assignment</p>
            </div>
          </div>

          {/* Assigned Teams */}
          <h2 style={styles.sectionTitle}>Assigned Teams</h2>

          {teams.map((team, idx) => (
            <div 
              key={idx} 
              style={styles.teamCard}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
              onClick={() => navigate(`/project-board/${team.id}`)}
            >
              <div style={styles.teamHeader}>
                <div style={styles.teamInfo}>
                  <div style={styles.teamTitleRow}>
                    <h3 style={styles.teamName}>{team.name}</h3>
                    <span style={{
                      ...styles.statusBadge,
                      ...(team.statusType === 'active' ? styles.activeBadge : 
                         team.statusType === 'progress' ? styles.progressBadge : 
                         styles.completedBadge)
                    }}>
                      {team.status}
                    </span>
                  </div>
                  <p style={styles.teamProject}>{team.project}</p>
                  <div style={styles.teamMeta}>
                    <div style={styles.metaItem}>
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      Team Lead: {team.teamLead}
                    </div>
                    <div style={styles.metaItem}>
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Deadline: {team.deadline}
                    </div>
                  </div>
                </div>
                <button style={styles.menuButton}>
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </button>
              </div>

              <div style={styles.teamFooter}>
                <div style={{display: 'flex', alignItems: 'center'}}>
                  <div style={styles.memberAvatars}>
                    {team.avatars.map((avatar, i) => (
                      <img 
                        key={i} 
                        src={avatar}
                        alt={`Team member ${i + 1}`}
                        style={{
                          ...styles.memberAvatar,
                          marginLeft: i === 0 ? 0 : '-8px',
                          objectFit: 'cover'
                        }}
                      />
                    ))}
                  </div>
                  <span style={styles.memberCount}>{team.members} members</span>
                </div>
                <div style={styles.techTags}>
                  {team.tags.map((tag, i) => (
                    <span key={i} style={styles.techTag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
};

export default Teams;