import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import logo from './logo.png';

const ProjectBoard = () => {
  const navigate = useNavigate();
  const { teamId } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '32px'
    },
    headerLeft: {
      flex: 1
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
    activeButton: {
      padding: '8px 16px',
      background: '#dcfce7',
      color: '#16a34a',
      border: 'none',
      borderRadius: '8px',
      fontSize: '13px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    activeDot: {
      width: '8px',
      height: '8px',
      background: '#16a34a',
      borderRadius: '50%'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: '20px',
      marginBottom: '32px'
    },
    statCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid #e5e7eb'
    },
    statHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '12px'
    },
    statIcon: {
      width: '36px',
      height: '36px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    statLabel: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0
    },
    statValue: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    statSubtext: {
      fontSize: '11px',
      color: '#10b981',
      margin: 0
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '20px'
    },
    teamMembersGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
      marginBottom: '32px'
    },
    memberCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid #e5e7eb',
      textAlign: 'center'
    },
    memberAvatar: {
      width: '64px',
      height: '64px',
      borderRadius: '50%',
      margin: '0 auto 12px',
      objectFit: 'cover'
    },
    memberName: {
      fontSize: '15px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    memberRole: {
      fontSize: '12px',
      color: '#6b7280',
      margin: '0 0 16px 0'
    },
    progressRing: {
      width: '120px',
      height: '120px',
      margin: '0 auto 12px',
      position: 'relative'
    },
    progressText: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#111827'
    },
    taskInfo: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '12px',
      color: '#6b7280',
      marginBottom: '8px'
    },
    statusBadge: {
      display: 'inline-block',
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: '600'
    },
    tasksSection: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    tableHeader: {
      borderBottom: '1px solid #e5e7eb'
    },
    th: {
      padding: '12px 16px',
      textAlign: 'left',
      fontSize: '12px',
      fontWeight: '600',
      color: '#6b7280',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    td: {
      padding: '16px',
      borderBottom: '1px solid #f3f4f6',
      fontSize: '14px',
      color: '#374151'
    },
    taskName: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    checkbox: {
      width: '18px',
      height: '18px',
      border: '2px solid #d1d5db',
      borderRadius: '4px',
      cursor: 'pointer'
    },
    checkboxChecked: {
      width: '18px',
      height: '18px',
      background: '#10b981',
      border: '2px solid #10b981',
      borderRadius: '4px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white'
    },
    assignedUser: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    userAvatarSmall: {
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    priorityBadge: {
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500'
    },
    bottomSection: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '24px',
      marginTop: '32px'
    },
    calendarSection: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb'
    },
    sectionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    viewLink: {
      fontSize: '14px',
      color: '#7c3aed',
      textDecoration: 'none',
      fontWeight: '500',
      cursor: 'pointer'
    },
    calendar: {
      width: '100%',
      marginBottom: '16px'
    },
    calendarHeader: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: '8px',
      marginBottom: '12px'
    },
    dayHeader: {
      textAlign: 'center',
      fontSize: '12px',
      fontWeight: '600',
      color: '#6b7280',
      padding: '8px 0'
    },
    calendarGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: '8px'
    },
    dayCell: {
      textAlign: 'center',
      padding: '12px 8px',
      fontSize: '14px',
      color: '#374151',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    dayCellEmpty: {
      textAlign: 'center',
      padding: '12px 8px',
      fontSize: '14px',
      color: '#d1d5db'
    },
    dayCellMilestone: {
      textAlign: 'center',
      padding: '12px 8px',
      fontSize: '14px',
      color: 'white',
      background: '#7c3aed',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer'
    },
    dayCellDeadline: {
      textAlign: 'center',
      padding: '12px 8px',
      fontSize: '14px',
      color: 'white',
      background: '#dc2626',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer'
    },
    dayCellMeeting: {
      textAlign: 'center',
      padding: '12px 8px',
      fontSize: '14px',
      color: '#111827',
      background: '#fef3c7',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer'
    },
    legend: {
      display: 'flex',
      gap: '16px',
      fontSize: '12px'
    },
    legendItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    legendDot: {
      width: '10px',
      height: '10px',
      borderRadius: '50%'
    },
    meetingsSection: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb'
    },
    meetingCard: {
      padding: '16px',
      background: '#f9fafb',
      borderRadius: '8px',
      marginBottom: '12px',
      border: '1px solid #e5e7eb'
    },
    meetingHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '12px'
    },
    meetingIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    },
    meetingInfo: {
      flex: 1
    },
    meetingTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    meetingTime: {
      fontSize: '12px',
      color: '#6b7280',
      margin: '0 0 8px 0'
    },
    meetingAttendees: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '12px',
      color: '#6b7280',
      marginBottom: '12px'
    },
    attendeeAvatars: {
      display: 'flex',
      marginRight: '6px'
    },
    attendeeAvatar: {
      width: '24px',
      height: '24px',
      borderRadius: '50%',
      border: '2px solid white',
      marginLeft: '-8px',
      fontSize: '10px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white'
    },
    joinButton: {
      padding: '8px 16px',
      background: '#7c3aed',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    viewDetailsButton: {
      padding: '8px 16px',
      background: 'white',
      color: '#374151',
      border: '1px solid #d1d5db',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    scheduleButton: {
      padding: '8px 16px',
      background: '#7c3aed',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    documentsSection: {
      gridColumn: '1 / -1',
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb',
      marginTop: '24px'
    },
    documentsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '16px'
    },
    documentCard: {
      padding: '20px',
      background: '#f9fafb',
      borderRadius: '8px',
      border: '1px solid #e5e7eb',
      transition: 'box-shadow 0.2s'
    },
    documentHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '16px'
    },
    documentIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px'
    },
    documentInfo: {
      flex: 1
    },
    documentTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    documentMeta: {
      fontSize: '12px',
      color: '#6b7280',
      margin: '0 0 2px 0'
    },
    documentActions: {
      display: 'flex',
      gap: '8px'
    },
    viewButton: {
      flex: 1,
      padding: '8px',
      background: 'white',
      color: '#7c3aed',
      border: '1px solid #7c3aed',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    downloadButton: {
      padding: '8px 12px',
      background: 'white',
      border: '1px solid #d1d5db',
      borderRadius: '6px',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    uploadButton: {
      padding: '8px 16px',
      background: '#7c3aed',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    }
  };

  const teamMembers = [
    {
      id: 1,
      name: 'Asheni Bandara',
      role: 'Senior Product Designer',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces',
      tasksAssigned: 12,
      tasksCompleted: 12,
      progress: 100,
      status: 'On Track',
      statusColor: '#dcfce7',
      statusText: '#16a34a',
      ringColor: '#10b981'
    },
    {
      id: 2,
      name: 'Pasan Rajinda',
      role: 'Senior Product Designer',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces',
      tasksAssigned: 10,
      tasksCompleted: 6,
      progress: 60,
      status: 'At-Risk',
      statusColor: '#fef3c7',
      statusText: '#d97706',
      ringColor: '#f59e0b'
    },
    {
      id: 3,
      name: 'Yashen Perera',
      role: 'Backend Developer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces',
      tasksAssigned: 14,
      tasksCompleted: 14,
      progress: 100,
      status: 'On Track',
      statusColor: '#dcfce7',
      statusText: '#16a34a',
      ringColor: '#10b981'
    },
    {
      id: 4,
      name: 'Nimuthu Mithara',
      role: 'UI/UX Designer',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces',
      tasksAssigned: 12,
      tasksCompleted: 12,
      progress: 100,
      status: 'Completed',
      statusColor: '#dbeafe',
      statusText: '#2563eb',
      ringColor: '#10b981'
    }
  ];

  const tasks = [
    {
      id: 1,
      name: 'Homepage redesign mockups',
      assignedTo: 'Emma Davis',
      avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=faces',
      deadline: 'Dec 28, 2024',
      daysLeft: '(2 days)',
      priority: 'High',
      priorityColor: '#fee2e2',
      priorityText: '#dc2626',
      status: 'In Progress',
      statusColor: '#fef3c7',
      statusText: '#d97706',
      completed: false
    },
    {
      id: 2,
      name: 'API integration for user auth',
      assignedTo: 'Mike Johnson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=faces',
      deadline: 'Dec 29, 2024',
      daysLeft: '',
      priority: 'Medium',
      priorityColor: '#fed7aa',
      priorityText: '#c2410c',
      status: 'Completed',
      statusColor: '#dcfce7',
      statusText: '#16a34a',
      completed: true
    },
    {
      id: 3,
      name: 'Responsive layout implementation',
      assignedTo: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=faces',
      deadline: 'Jan 05, 2025',
      daysLeft: '',
      priority: 'High',
      priorityColor: '#fee2e2',
      priorityText: '#dc2626',
      status: 'In Progress',
      statusColor: '#fef3c7',
      statusText: '#d97706',
      completed: false
    },
    {
      id: 4,
      name: 'Cross-browser testing',
      assignedTo: 'Alex Martinez',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces',
      deadline: 'Jan 08, 2025',
      daysLeft: '',
      priority: 'Low',
      priorityColor: '#e0e7ff',
      priorityText: '#4f46e5',
      status: 'Not Started',
      statusColor: '#f3f4f6',
      statusText: '#6b7280',
      completed: false
    },
    {
      id: 5,
      name: 'Performance optimization',
      assignedTo: 'Mike Johnson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=faces',
      deadline: 'Dec 30, 2024',
      daysLeft: '(4 days)',
      priority: 'Medium',
      priorityColor: '#fed7aa',
      priorityText: '#c2410c',
      status: 'Not Started',
      statusColor: '#f3f4f6',
      statusText: '#6b7280',
      completed: false
    }
  ];

  const meetings = [
    {
      id: 1,
      title: 'Design Review Meeting',
      time: '2:00 PM - 3:00 PM',
      attendees: [
        { initials: 'ED', bg: '#f59e0b' },
        { initials: 'SC', bg: '#ef4444' }
      ],
      total: '+2 others',
      icon: '📅',
      iconBg: '#e9d5ff',
      action: 'Join Meeting'
    },
    {
      id: 2,
      title: 'Sprint Planning',
      time: '10:00 AM - 11:00 AM',
      attendees: [
        { initials: 'MJ', bg: '#6b7280' },
        { initials: 'AM', bg: '#9ca3af' }
      ],
      total: 'All team',
      icon: '📋',
      iconBg: '#fef3c7',
      action: 'View Details'
    },
    {
      id: 3,
      title: 'Client Presentation',
      time: '3:00 PM - 4:00 PM',
      attendees: [
        { initials: 'AB', bg: '#10b981' }
      ],
      total: '+client',
      icon: '🎯',
      iconBg: '#fee2e2',
      action: 'View Details'
    }
  ];

  const documents = [
    {
      id: 1,
      title: 'Project Requirements.docx',
      uploadedBy: 'John Manager',
      date: 'Dec 15, 2024',
      icon: '📄',
      iconBg: '#dbeafe',
      iconColor: '#2563eb'
    },
    {
      id: 2,
      title: 'Budget Tracker.xlsx',
      uploadedBy: 'John Manager',
      date: 'Dec 18, 2024',
      icon: '📊',
      iconBg: '#dcfce7',
      iconColor: '#16a34a'
    },
    {
      id: 3,
      title: 'Design Mockups.pdf',
      uploadedBy: 'Emma Davis',
      date: 'Dec 20, 2024',
      icon: '🎨',
      iconBg: '#fce7f3',
      iconColor: '#db2777'
    },
    {
      id: 4,
      title: 'Technical Specs.docx',
      uploadedBy: 'Mike Johnson',
      date: 'Dec 22, 2024',
      icon: '📄',
      iconBg: '#dbeafe',
      iconColor: '#2563eb'
    },
    {
      id: 5,
      title: 'Test Cases.pdf',
      uploadedBy: 'Alex Martinez',
      date: 'Dec 23, 2024',
      icon: '📋',
      iconBg: '#f3e8ff',
      iconColor: '#9333ea'
    },
    {
      id: 6,
      title: 'Timeline.xlsx',
      uploadedBy: 'John Manager',
      date: 'Dec 24, 2024',
      icon: '📈',
      iconBg: '#dcfce7',
      iconColor: '#16a34a'
    }
  ];

  const calendarDays = [
    { day: 27, type: 'empty' },
    { day: 28, type: 'normal' },
    { day: 29, type: 'normal' },
    { day: 30, type: 'normal' },
    { day: 31, type: 'normal' },
    { day: 1, type: 'normal' },
    { day: 2, type: 'normal' },
    { day: 3, type: 'normal' },
    { day: 4, type: 'normal' },
    { day: 5, type: 'milestone' },
    { day: 6, type: 'normal' },
    { day: 7, type: 'normal' },
    { day: 8, type: 'meeting' },
    { day: 9, type: 'normal' },
    { day: 10, type: 'normal' },
    { day: 11, type: 'normal' },
    { day: 12, type: 'normal' },
    { day: 13, type: 'normal' },
    { day: 14, type: 'normal' },
    { day: 15, type: 'deadline' },
    { day: 16, type: 'normal' },
    { day: 17, type: 'normal' },
    { day: 18, type: 'normal' },
    { day: 19, type: 'milestone' },
    { day: 20, type: 'deadline' },
    { day: 21, type: 'deadline' },
    { day: 22, type: 'normal' },
    { day: 23, type: 'meeting' },
    { day: 24, type: 'normal' },
    { day: 25, type: 'normal' },
    { day: 26, type: 'normal' },
    { day: 27, type: 'normal' },
    { day: 28, type: 'normal' },
    { day: 29, type: 'normal' },
    { day: 30, type: 'normal' },
    { day: 31, type: 'normal' }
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
          <div style={styles.headerLeft}>
            <h1 style={styles.title}>Website Redesign Project</h1>
            <p style={styles.subtitle}>Complete redesign of company website with modern UI/UX, improved performance and mobile responsiveness</p>
          </div>
          <button style={styles.activeButton}>
            <div style={styles.activeDot}></div>
            Active
          </button>
        </div>

        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{...styles.statIcon, background: '#eff6ff'}}>
                <svg width="20" height="20" fill="none" stroke="#3b82f6" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <span style={styles.statLabel}>Overall Progress</span>
            </div>
            <p style={styles.statValue}>3 of 4</p>
            <p style={styles.statSubtext}>milestones completed</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{...styles.statIcon, background: '#eff6ff'}}>
                <svg width="20" height="20" fill="none" stroke="#3b82f6" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <span style={styles.statLabel}>Total Tasks</span>
            </div>
            <p style={styles.statValue}>48</p>
            <p style={styles.statSubtext}>+5% from last week</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{...styles.statIcon, background: '#dcfce7'}}>
                <svg width="20" height="20" fill="none" stroke="#16a34a" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span style={styles.statLabel}>Completed</span>
            </div>
            <p style={styles.statValue}>36</p>
            <p style={styles.statSubtext}>75% completion rate</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{...styles.statIcon, background: '#fef3c7'}}>
                <svg width="20" height="20" fill="none" stroke="#d97706" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span style={styles.statLabel}>Remaining</span>
            </div>
            <p style={styles.statValue}>12</p>
            <p style={styles.statSubtext}>tasks in progress</p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statHeader}>
              <div style={{...styles.statIcon, background: '#f3e8ff'}}>
                <svg width="20" height="20" fill="none" stroke="#9333ea" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span style={styles.statLabel}>Days Left</span>
            </div>
            <p style={styles.statValue}>18</p>
            <p style={styles.statSubtext}>until deadline</p>
          </div>
        </div>

        {/* Task Progress by Team Member */}
        <h2 style={styles.sectionTitle}>Task Progress by Team Member</h2>
        <div style={styles.teamMembersGrid}>
          {teamMembers.map((member) => (
            <div key={member.id} style={styles.memberCard}>
              <img 
                src={member.avatar}
                alt={member.name}
                style={styles.memberAvatar}
              />
              <h3 style={styles.memberName}>{member.name}</h3>
              <p style={styles.memberRole}>{member.role}</p>
              
              <div style={styles.progressRing}>
                <svg width="120" height="120" style={{transform: 'rotate(-90deg)'}}>
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    stroke="#f3f4f6"
                    strokeWidth="10"
                    fill="none"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    stroke={member.ringColor}
                    strokeWidth="10"
                    fill="none"
                    strokeDasharray={`${member.progress * 3.14} 314`}
                    strokeLinecap="round"
                  />
                </svg>
                <div style={styles.progressText}>{member.progress}%</div>
              </div>
              
              <div style={styles.taskInfo}>
                <span>{member.tasksAssigned} tasks assigned</span>
                <span style={{...styles.statusBadge, background: member.statusColor, color: member.statusText}}>
                  {member.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Tasks & Deadlines */}
        <div style={styles.tasksSection}>
          <h2 style={styles.sectionTitle}>Tasks & Deadlines</h2>
          <table style={styles.table}>
            <thead style={styles.tableHeader}>
              <tr>
                <th style={styles.th}>Task Name</th>
                <th style={styles.th}>Assigned To</th>
                <th style={styles.th}>Deadline</th>
                <th style={styles.th}>Priority</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td style={styles.td}>
                    <div style={styles.taskName}>
                      {task.completed ? (
                        <div style={styles.checkboxChecked}>
                          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      ) : (
                        <div style={styles.checkbox}></div>
                      )}
                      <span>{task.name}</span>
                    </div>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.assignedUser}>
                      <img 
                        src={task.avatar}
                        alt={task.assignedTo}
                        style={styles.userAvatarSmall}
                      />
                      <span>{task.assignedTo}</span>
                    </div>
                  </td>
                  <td style={styles.td}>
                    {task.deadline} {task.daysLeft && <span style={{color: '#dc2626'}}>{task.daysLeft}</span>}
                  </td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.priorityBadge,
                      background: task.priorityColor,
                      color: task.priorityText
                    }}>
                      {task.priority}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.priorityBadge,
                      background: task.statusColor,
                      color: task.statusText
                    }}>
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Section: Calendar & Meetings */}
        <div style={styles.bottomSection}>
          {/* Calendar & Milestones */}
          <div style={styles.calendarSection}>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Calendar & Milestones</h2>
              <a style={styles.viewLink}>View Full Calendar</a>
            </div>
            
            <div style={styles.calendar}>
              <div style={styles.calendarHeader}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} style={styles.dayHeader}>{day}</div>
                ))}
              </div>
              
              <div style={styles.calendarGrid}>
                {calendarDays.map((item, index) => {
                  let cellStyle = styles.dayCell;
                  if (item.type === 'empty') cellStyle = styles.dayCellEmpty;
                  if (item.type === 'milestone') cellStyle = styles.dayCellMilestone;
                  if (item.type === 'deadline') cellStyle = styles.dayCellDeadline;
                  if (item.type === 'meeting') cellStyle = styles.dayCellMeeting;
                  
                  return (
                    <div 
                      key={index} 
                      style={cellStyle}
                      onMouseEnter={(e) => {
                        if (item.type === 'normal') {
                          e.target.style.background = '#f3f4f6';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (item.type === 'normal') {
                          e.target.style.background = 'transparent';
                        }
                      }}
                    >
                      {item.day}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={styles.legend}>
              <div style={styles.legendItem}>
                <div style={{...styles.legendDot, background: '#7c3aed'}}></div>
                <span>Milestone</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.legendDot, background: '#dc2626'}}></div>
                <span>High Priority Deadline</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.legendDot, background: '#fbbf24'}}></div>
                <span>Meeting</span>
              </div>
            </div>
          </div>

          {/* Upcoming Meetings */}
          <div style={styles.meetingsSection}>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Upcoming Meetings</h2>
              <button 
                style={styles.scheduleButton}
                onMouseEnter={(e) => e.target.style.background = '#6d28d9'}
                onMouseLeave={(e) => e.target.style.background = '#7c3aed'}
              >
                Schedule New
              </button>
            </div>

            {meetings.map((meeting) => (
              <div key={meeting.id} style={styles.meetingCard}>
                <div style={styles.meetingHeader}>
                  <div style={{...styles.meetingIcon, background: meeting.iconBg}}>
                    {meeting.icon}
                  </div>
                  <div style={styles.meetingInfo}>
                    <h3 style={styles.meetingTitle}>{meeting.title}</h3>
                    <p style={styles.meetingTime}>
                      <svg style={{width: '14px', height: '14px', display: 'inline', verticalAlign: 'middle', marginRight: '4px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {meeting.time}
                    </p>
                  </div>
                </div>

                <div style={styles.meetingAttendees}>
                  <div style={styles.attendeeAvatars}>
                    {meeting.attendees.map((attendee, index) => (
                      <div 
                        key={index} 
                        style={{
                          ...styles.attendeeAvatar,
                          background: attendee.bg,
                          marginLeft: index === 0 ? '0' : '-8px'
                        }}
                      >
                        {attendee.initials}
                      </div>
                    ))}
                  </div>
                  <span>{meeting.total}</span>
                </div>

                {meeting.action === 'Join Meeting' ? (
                  <button 
                    style={styles.joinButton}
                    onMouseEnter={(e) => e.target.style.background = '#6d28d9'}
                    onMouseLeave={(e) => e.target.style.background = '#7c3aed'}
                  >
                    Join Meeting
                  </button>
                ) : (
                  <button 
                    style={styles.viewDetailsButton}
                    onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
                    onMouseLeave={(e) => e.target.style.background = 'white'}
                  >
                    View Details
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Project Documents */}
        <div style={styles.documentsSection}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Project Documents</h2>
            <button 
              style={styles.uploadButton}
              onMouseEnter={(e) => e.target.style.background = '#6d28d9'}
              onMouseLeave={(e) => e.target.style.background = '#7c3aed'}
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload Document
            </button>
          </div>

          <div style={styles.documentsGrid}>
            {documents.map((doc) => (
              <div 
                key={doc.id} 
                style={styles.documentCard}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
              >
                <div style={styles.documentHeader}>
                  <div style={{...styles.documentIcon, background: doc.iconBg, color: doc.iconColor}}>
                    {doc.icon}
                  </div>
                  <div style={styles.documentInfo}>
                    <h3 style={styles.documentTitle}>{doc.title}</h3>
                    <p style={styles.documentMeta}>Uploaded by {doc.uploadedBy}</p>
                    <p style={styles.documentMeta}>{doc.date}</p>
                  </div>
                </div>

                <div style={styles.documentActions}>
                  <button 
                    style={styles.viewButton}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#7c3aed';
                      e.target.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'white';
                      e.target.style.color = '#7c3aed';
                    }}
                  >
                    View
                  </button>
                  <button 
                    style={styles.downloadButton}
                    onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
                    onMouseLeave={(e) => e.target.style.background = 'white'}
                  >
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectBoard;