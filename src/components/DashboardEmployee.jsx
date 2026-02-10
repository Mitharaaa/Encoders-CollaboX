import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';

const DashboardEmployee = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [skillFilter, setSkillFilter] = useState('All Skills');
  const [ratingFilter, setRatingFilter] = useState('All Ratings');
  const [deadlineFilter, setDeadlineFilter] = useState('All Deadlines');

  const tasks = [
    {
      id: 1,
      title: 'Frontend Development - Dashboard Redesign',
      tags: ['React', 'Typescript', 'Tailwind CSS'],
      dueDate: 'Dec 28, 2024',
      timeLeft: '5 days left',
      matchScore: 95,
      status: 'Highly Suitable',
      statusBg: '#dcfce7',
      statusText: '#15803d'
    },
    {
      id: 2,
      title: 'API Integration - Payment Gateway',
      tags: ['Backend', 'Integration', 'Typescript'],
      dueDate: 'Jan 5, 2025',
      timeLeft: '12 days left',
      matchScore: 88,
      status: 'Suitable',
      statusBg: '#dbeafe',
      statusText: '#1d4ed8'
    },
    {
      id: 3,
      title: 'Mobile App UI/UX Design',
      tags: ['Figma', 'UI Design', 'Prototyping'],
      dueDate: 'Jan 10, 2025',
      timeLeft: '17 days left',
      matchScore: 65,
      status: 'Medium Suitability',
      statusBg: '#fef3c7',
      statusText: '#a16207'
    },
    {
      id: 4,
      title: 'Data Analytics Dashboard',
      tags: ['Python', 'Pandas', 'Data Viz'],
      dueDate: 'Feb 10, 2024',
      timeLeft: '7 days left',
      matchScore: 45,
      status: 'Not Recommended',
      statusBg: '#fee2e2',
      statusText: '#991b1b'
    }
  ];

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
      background: 'rgba(79, 70, 229, 0.36)',
      color: '#4F46E5',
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
      display: 'flex'
    },
    tasksSection: {
      flex: 1,
      padding: '24px'
    },
    header: {
      marginBottom: '24px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    subtitle: {
      fontSize: '14px',
      color: '#6b7280',
      margin: 0
    },
    filters: {
      display: 'flex',
      gap: '12px',
      marginBottom: '24px'
    },
    searchInput: {
      flex: 1,
      padding: '8px 16px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none'
    },
    select: {
      padding: '8px 16px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none',
      background: 'white',
      cursor: 'pointer'
    },
    tasksList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    taskCard: {
      background: 'white',
      borderRadius: '16px',
      border: '1px solid #e5e7eb',
      padding: '20px',
      boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
    },
    taskCardTop: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '16px'
    },
    taskInfo: {
      flex: 1
    },
    taskTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 12px 0'
    },
    taskTags: {
      display: 'flex',
      gap: '8px',
      marginBottom: '0'
    },
    tag: {
      padding: '6px 12px',
      background: '#eff6ff',
      color: '#3b82f6',
      fontSize: '12px',
      fontWeight: '500',
      borderRadius: '6px'
    },
    taskScore: {
      textAlign: 'right',
      minWidth: '100px'
    },
    scoreNumber: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#10b981',
      margin: '0 0 2px 0',
      lineHeight: '1'
    },
    scoreLabel: {
      fontSize: '11px',
      color: '#9ca3af',
      margin: '0 0 8px 0'
    },
    statusBadge: {
      padding: '4px 12px',
      fontSize: '11px',
      fontWeight: '600',
      borderRadius: '6px',
      display: 'inline-block'
    },
    taskMeta: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      fontSize: '13px',
      color: '#6b7280',
      paddingTop: '16px',
      borderTop: '1px solid #f3f4f6',
      marginBottom: '16px'
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    viewButton: {
      width: '30%',
      padding: '12px',
      background: 'linear-gradient(135deg, #252AE9, #B915C8)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    profileSidebar: {
      width: '320px',
      background: 'white',
      borderLeft: '1px solid #e5e7eb',
      padding: '24px'
    },
    editButton: {
      display: 'flex',
      justifyContent: 'flex-end',
      marginBottom: '16px'
    },
    iconButton: {
      background: 'none',
      border: 'none',
      color: '#9ca3af',
      cursor: 'pointer',
      padding: '4px'
    },
    profileHeader: {
      textAlign: 'center',
      marginBottom: '24px'
    },
    profileAvatar: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      objectFit: 'cover',
      margin: '0 auto 12px',
      border: '3px solid #e5e7eb'
    },
    profileName: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    profileTitle: {
      fontSize: '14px',
      color: '#6b7280',
      margin: 0
    },
    performanceCard: {
      background: 'linear-gradient(135deg, #252AE9, #B915C8)',
      borderRadius: '8px',
      padding: '16px',
      textAlign: 'center',
      marginBottom: '24px'
    },
    performanceNumber: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: 'white',
      margin: '0 0 4px 0'
    },
    performanceLabel: {
      fontSize: '14px',
      color: '#c7d2fe',
      margin: 0
    },
    statsSection: {
      marginBottom: '24px'
    },
    statTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '12px'
    },
    statRow: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '8px'
    },
    statNumber: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#111827'
    },
    progressBar: {
      flex: 1,
      marginLeft: '16px',
      height: '8px',
      background: '#e5e7eb',
      borderRadius: '4px',
      overflow: 'hidden'
    },
    progressFill: {
      height: '100%',
      background: '#10b981',
      borderRadius: '4px'
    },
    statItem: {
      marginBottom: '12px'
    },
    statLabel: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '14px',
      marginBottom: '4px'
    },
    statLabelText: {
      color: '#6b7280'
    },
    statValue: {
      fontWeight: '600',
      color: '#111827'
    },
    skillsSection: {
      marginBottom: '24px'
    },
    skillTags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px'
    },
    skillTag: {
      padding: '4px 12px',
      fontSize: '12px',
      fontWeight: '500',
      borderRadius: '16px'
    },
    achievementCard: {
      background: 'linear-gradient(135deg, #252AE9, #B915C8)',
      borderRadius: '12px',
      padding: '24px',
      color: 'white'
    },
    achievementHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '12px'
    },
    achievementTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      margin: '0 0 4px 0'
    },
    achievementSubtitle: {
      fontSize: '14px',
      color: '#c7d2fe',
      margin: 0
    },
    achievementText: {
      fontSize: '14px',
      color: '#c7d2fe',
      marginBottom: '16px',
      lineHeight: '1.5'
    },
    achievementButton: {
      width: '100%',
      padding: '10px',
      background: 'white',
      color: '#4f46e5',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s'
    }
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.logoSection}>
          <div style={{...styles.logo, cursor: 'pointer'}} onClick={() => navigate('/dashboard-employee')}>
            <img src={logo} alt="CollaboX Logo" style={{height: '50px', width: 'auto'}} />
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
              <a href="/employee-profile" style={styles.navLink}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Profile</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a href="/my-teams" style={styles.navLink}>
                <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span>My tasks</span>
              </a>
            </li>
            <li style={styles.navItem}>
              <a onClick={() => navigate('/status')} style={styles.navLink}>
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
        {/* Tasks Section */}
        <div style={styles.tasksSection}>
          <div style={styles.header}>
            <h1 style={styles.title}>Available Tasks</h1>
            <p style={styles.subtitle}>Find and apply for tasks that match your skills</p>
          </div>

          <div style={styles.filters}>
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
            <select
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              style={styles.select}
            >
              <option>All Skills</option>
            </select>
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              style={styles.select}
            >
              <option>All Ratings</option>
            </select>
            <select
              value={deadlineFilter}
              onChange={(e) => setDeadlineFilter(e.target.value)}
              style={styles.select}
            >
              <option>All Deadlines</option>
            </select>
          </div>

          <div style={styles.tasksList}>
            {tasks.map((task) => (
              <div key={task.id} style={styles.taskCard}>
                <div style={styles.taskCardTop}>
                  <div style={styles.taskInfo}>
                    <h3 style={styles.taskTitle}>{task.title}</h3>
                    <div style={styles.taskTags}>
                      {task.tags.map((tag, index) => (
                        <span key={index} style={styles.tag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div style={styles.taskScore}>
                    <p style={styles.scoreNumber}>{task.matchScore}%</p>
                    <p style={styles.scoreLabel}>Match Score</p>
                    <span style={{...styles.statusBadge, background: task.statusBg, color: task.statusText}}>
                      {task.status}
                    </span>
                  </div>
                </div>

                <div style={styles.taskMeta}>
                  <div style={styles.metaItem}>
                    <svg style={{width: '16px', height: '16px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Due: {task.dueDate}</span>
                  </div>
                  <div style={styles.metaItem}>
                    <svg style={{width: '16px', height: '16px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{task.timeLeft}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
    <button 
    style={styles.viewButton}
    onClick={() => navigate(`/task-match/${task.id}`)}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-1px)';
      e.currentTarget.style.boxShadow = '0 6px 16px rgba(91,33,182,0.35)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    View
  </button>
</div>

              </div>
            ))}
          </div>
        </div>

        {/* Profile Sidebar */}
        <div style={styles.profileSidebar}>
          <div style={styles.editButton}>
            <button style={styles.iconButton}>
              <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          </div>

          <div style={styles.profileHeader}>
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces"
              alt="John Doe"
              style={styles.profileAvatar}
            />
            <h2 style={styles.profileName}>John Doe</h2>
            <p style={styles.profileTitle}>Senior Software Developer</p>
          </div>

          <div style={styles.performanceCard}>
            <p style={styles.performanceNumber}>92%</p>
            <p style={styles.performanceLabel}>Overall Performance</p>
          </div>

          <div style={styles.statsSection}>
            <h3 style={styles.statTitle}>Completed Tasks</h3>
            <div style={styles.statRow}>
              <span style={styles.statNumber}>47</span>
              <div style={styles.progressBar}>
                <div style={{...styles.progressFill, width: '94%'}}></div>
              </div>
            </div>
          </div>

          <div style={styles.statsSection}>
            <div style={styles.statItem}>
              <div style={styles.statLabel}>
                <span style={styles.statLabelText}>Success Rate</span>
                <span style={styles.statValue}>96%</span>
              </div>
              <div style={styles.progressBar}>
                <div style={{...styles.progressFill, width: '96%', background: '#3b82f6'}}></div>
              </div>
            </div>

            <div style={styles.statItem}>
              <div style={styles.statLabel}>
                <span style={styles.statLabelText}>On-time Delivery</span>
                <span style={styles.statValue}>89%</span>
              </div>
              <div style={styles.progressBar}>
                <div style={{...styles.progressFill, width: '89%'}}></div>
              </div>
            </div>
          </div>

          <div style={styles.skillsSection}>
            <h3 style={styles.statTitle}>Top Skills</h3>
            <div style={styles.skillTags}>
              <span style={{...styles.skillTag, background: '#dbeafe', color: '#1d4ed8'}}>React</span>
              <span style={{...styles.skillTag, background: '#f3e8ff', color: '#7c3aed'}}>Typescript</span>
              <span style={{...styles.skillTag, background: '#fce7f3', color: '#be185d'}}>Node.js</span>
              <span style={{...styles.skillTag, background: '#dcfce7', color: '#15803d'}}>REST API</span>
            </div>
          </div>

          <div style={styles.achievementCard}>
            <div style={styles.achievementHeader}>
              <svg style={{width: '40px', height: '40px'}} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <div>
                <p style={styles.achievementTitle}>Achievement</p>
                <p style={styles.achievementSubtitle}>Top Performer</p>
              </div>
            </div>
            <p style={styles.achievementText}>
              You're in the top 10% of employees this month. Keep up the excellent work!
            </p>
            <button 
              style={styles.achievementButton}
              onClick={() => navigate('/my-achievements')}
              onMouseEnter={(e) => e.target.style.background = '#f0f0ff'}
              onMouseLeave={(e) => e.target.style.background = 'white'}
            >
              View All Achievements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardEmployee;
