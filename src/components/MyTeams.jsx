import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';

const MyTeams = () => {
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
      padding: '32px 48px',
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
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
      marginBottom: '32px'
    },
    statCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb'
    },
    statHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '8px'
    },
    statIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px'
    },
    statValue: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    },
    statLabel: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    },
    teamCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb',
      marginBottom: '20px'
    },
    teamHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '8px'
    },
    teamTitleSection: {
      flex: 1
    },
    teamTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0',
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    teamDescription: {
      fontSize: '13px',
      color: '#6b7280',
      margin: '0 0 16px 0'
    },
    statusBadge: {
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500'
    },
    teamMeta: {
      display: 'flex',
      gap: '20px',
      fontSize: '13px',
      color: '#6b7280',
      marginBottom: '16px'
    },
    teamMetaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    progressSection: {
      marginBottom: '16px'
    },
    progressLabel: {
      fontSize: '13px',
      color: '#6b7280',
      marginBottom: '8px'
    },
    progressBar: {
      width: '100%',
      height: '8px',
      background: '#f3f4f6',
      borderRadius: '4px',
      overflow: 'hidden'
    },
    progressFill: {
      height: '100%',
      background: 'linear-gradient(90deg, #8b5cf6 0%, #6366f1 100%)',
      borderRadius: '4px'
    },
    teamMembers: {
      marginBottom: '16px'
    },
    memberAvatars: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    avatarGroup: {
      display: 'flex',
      marginRight: '8px'
    },
    memberAvatar: {
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      border: '2px solid white',
      objectFit: 'cover',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: '600',
      color: 'white',
      marginLeft: '-8px'
    },
    moreMembers: {
      fontSize: '13px',
      color: '#6b7280'
    },
    skillTags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      marginBottom: '16px'
    },
    skillTag: {
      padding: '4px 12px',
      background: '#eff6ff',
      color: '#2563eb',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500'
    },
    teamActions: {
      display: 'flex',
      gap: '12px',
      paddingTop: '16px',
      borderTop: '1px solid #f3f4f6'
    },
    actionButton: {
      flex: 1,
      padding: '10px',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      cursor: 'pointer',
      transition: 'all 0.2s',
      textAlign: 'center'
    },
    completionBadge: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#6b7280'
    }
  };

  const teams = [
    {
      id: 1,
      name: 'Frontend Development Team',
      description: 'E-Commerce Platform Redesign',
      status: 'Active',
      statusBg: '#dcfce7',
      statusColor: '#16a34a',
      role: 'Frontend Developer',
      teamLead: 'Sarah Mitchell',
      dueDate: 'Mar 15, 2024',
      progress: 68,
      completion: '68%',
      members: [
        { avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces', name: 'Sarah Mitchell' },
        { avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces', name: 'John Doe' },
        { initials: '+2', bg: '#6b7280' }
      ],
      moreMembers: '(You + 5 others)',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js']
    },
    {
      id: 2,
      name: 'Mobile App Development',
      description: 'Customer Portal Mobile App',
      status: 'In Progress',
      statusBg: '#dbeafe',
      statusColor: '#2563eb',
      role: 'UI Developer',
      teamLead: 'Michael Chen',
      dueDate: 'Apr 22, 2024',
      progress: 45,
      completion: '45%',
      members: [
        { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces', name: 'Michael Chen' },
        { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces', name: 'Alex Lee' },
        { avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=faces', name: 'Kate Parker' },
        { initials: '+1', bg: '#6b7280' }
      ],
      moreMembers: '(You + 3 others)',
      skills: ['React Native', 'JavaScript', 'Firebase', 'Redux']
    }
  ];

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
              <a href="/employee-profile" style={styles.navLink}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Profile</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="/my-teams" style={styles.navLinkActive}>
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
            <div style={styles.userAvatar}>AM</div>
            <div style={{flex: 1}}>
              <p style={styles.userName}>Alex Morgan</p>
              <p style={styles.userRole}>Senior Developer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.header}>
          <h1 style={styles.title}>My Teams</h1>
          <p style={styles.subtitle}>Teams you are currently part of</p>
        </div>

        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{...styles.statIcon, background: '#dbeafe'}}>
                <svg width="20" height="20" fill="none" stroke="#2563eb" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <p style={styles.statValue}>5</p>
            <p style={styles.statLabel}>My Teams</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{...styles.statIcon, background: '#f3e8ff'}}>
                <svg width="20" height="20" fill="none" stroke="#9333ea" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <p style={styles.statValue}>3</p>
            <p style={styles.statLabel}>Active Teams</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{...styles.statIcon, background: '#d1fae5'}}>
                <svg width="20" height="20" fill="none" stroke="#10b981" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p style={styles.statValue}>2</p>
            <p style={styles.statLabel}>Completed Teams</p>
          </div>
        </div>

        {/* Teams List */}
        <div>
          {teams.map((team) => (
            <div key={team.id} style={styles.teamCard}>
              <div style={styles.teamHeader}>
                <div style={styles.teamTitleSection}>
                  <h3 style={styles.teamTitle}>
                    {team.name}
                    <span style={{...styles.statusBadge, background: team.statusBg, color: team.statusColor}}>
                      {team.status}
                    </span>
                  </h3>
                  <p style={styles.teamDescription}>{team.description}</p>
                </div>
                <span style={styles.completionBadge}>{team.completion}</span>
              </div>

              <div style={styles.teamMeta}>
                <div style={styles.teamMetaItem}>
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>Your Role: <strong>{team.role}</strong></span>
                </div>
                <div style={styles.teamMetaItem}>
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>Team Lead: <strong>{team.teamLead}</strong></span>
                </div>
                <div style={styles.teamMetaItem}>
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Due: <strong>{team.dueDate}</strong></span>
                </div>
              </div>

              <div style={styles.progressSection}>
                <div style={styles.progressLabel}>Progress</div>
                <div style={styles.progressBar}>
                  <div style={{...styles.progressFill, width: `${team.progress}%`}}></div>
                </div>
              </div>

              <div style={styles.teamMembers}>
                <div style={styles.memberAvatars}>
                  <div style={styles.avatarGroup}>
                    {team.members.map((member, index) => (
                      member.avatar ? (
                        <img
                          key={index}
                          src={member.avatar}
                          alt={member.name}
                          style={{
                            ...styles.memberAvatar,
                            marginLeft: index === 0 ? '0' : '-8px'
                          }}
                        />
                      ) : (
                        <div 
                          key={index} 
                          style={{
                            ...styles.memberAvatar, 
                            background: member.bg,
                            marginLeft: index === 0 ? '0' : '-8px'
                          }}
                        >
                          {member.initials}
                        </div>
                      )
                    ))}
                  </div>
                  <span style={styles.moreMembers}>{team.moreMembers}</span>
                </div>
              </div>

              <div style={styles.skillTags}>
                {team.skills.map((skill, index) => (
                  <span key={index} style={styles.skillTag}>{skill}</span>
                ))}
              </div>

              <div style={styles.teamActions}>
                <button 
                  style={styles.actionButton}
                  onClick={() => navigate(`/project-board/${team.id}`)}
                  onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
                  onMouseLeave={(e) => e.target.style.background = 'white'}
                >
                  Project Board
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyTeams;