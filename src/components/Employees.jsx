import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';
// Professional profile image - using real human photo
const avatarJA = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces';

const Employees = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const employees = [
    {
      id: 1,
      name: 'Alex Johnson',
      email: 'alex.johnson@example.com',
      employeeId: 'EMP-1024',
      department: 'Engineering',
      departmentColor: '#dbeafe',
      departmentTextColor: '#3b82f6',
      seniority: 'Senior',
      status: 'Available',
      statusColor: '#10b981',
      teams: '3 teams',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces'
    },
    {
      id: 2,
      name: 'Sarah Martinez',
      email: 'sarah.martinez@example.com',
      employeeId: 'EMP-1049',
      department: 'Design',
      departmentColor: '#f3e8ff',
      departmentTextColor: '#a855f7',
      seniority: 'Lead',
      status: 'Busy',
      statusColor: '#f59e0b',
      teams: '5 teams',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces'
    },
    {
      id: 3,
      name: 'Michael Chen',
      email: 'michael.chen@example.com',
      employeeId: 'EMP-1156',
      department: 'Marketing',
      departmentColor: '#d1fae5',
      departmentTextColor: '#10b981',
      seniority: 'Mid',
      status: 'Available',
      statusColor: '#10b981',
      teams: '2 teams',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces'
    },
    {
      id: 4,
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@example.com',
      employeeId: 'EMP-1203',
      department: 'Sales',
      departmentColor: '#fef9c3',
      departmentTextColor: '#eab308',
      seniority: 'Junior',
      status: 'On Leave',
      statusColor: '#6b7280',
      teams: '1 team',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces'
    },
    {
      id: 5,
      name: 'David Kim',
      email: 'david.kim@example.com',
      employeeId: 'EMP-1267',
      department: 'Engineering',
      departmentColor: '#dbeafe',
      departmentTextColor: '#3b82f6',
      seniority: 'Senior',
      status: 'Busy',
      statusColor: '#f59e0b',
      teams: '4 teams',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=faces'
    },
    {
      id: 6,
      name: 'Jane Winston',
      email: 'jane.winston@example.com',
      employeeId: 'EMP-1288',
      department: 'Design',
      departmentColor: '#f3e8ff',
      departmentTextColor: '#a855f7',
      seniority: 'Junior',
      status: 'Available',
      statusColor: '#10b981',
      teams: '4 teams',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=faces'
    },
    {
      id: 7,
      name: 'Charles Harrison',
      email: 'charles.harrison@example.com',
      employeeId: 'EMP-1325',
      department: 'Marketing',
      departmentColor: '#d1fae5',
      departmentTextColor: '#10b981',
      seniority: 'Senior',
      status: 'On Leave',
      statusColor: '#6b7280',
      teams: '1 team',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces'
    },
    {
      id: 8,
      name: 'Kate Perl',
      email: 'kate.perl@example.com',
      employeeId: 'EMP-1227',
      department: 'Engineering',
      departmentColor: '#dbeafe',
      departmentTextColor: '#3b82f6',
      seniority: 'Lead',
      status: 'Busy',
      statusColor: '#f59e0b',
      teams: '2 teams',
      avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=faces'
    },
    {
      id: 9,
      name: 'Andrew Willis',
      email: 'andrew.willis@example.com',
      employeeId: 'EMP-1240',
      department: 'Engineering',
      departmentColor: '#dbeafe',
      departmentTextColor: '#3b82f6',
      seniority: 'Mid',
      status: 'Available',
      statusColor: '#10b981',
      teams: '5 teams',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=faces'
    }
  ];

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
      justifyContent: 'space-between',
      boxSizing: 'border-box'
    },
    headerContent: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    pageTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    },
    addButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 20px',
      background: '#6366f1',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    filtersSection: {
      background: '#f9fafb',
      padding: '16px 32px'
    },
    filtersRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      flexWrap: 'wrap'
    },
    searchBox: {
      position: 'relative',
      flex: '0 0 auto',
      width: '280px',
      boxSizing: 'border-box'
    },
    searchIcon: {
      position: 'absolute',
      left: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#9ca3af',
      pointerEvents: 'none'
    },
    searchInput: {
      width: '100%',
      padding: '10px 12px 10px 40px',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      outline: 'none',
      transition: 'border-color 0.2s',
      boxSizing: 'border-box'
    },
    filterSelect: {
      padding: '10px 40px 10px 16px',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      background: 'white',
      color: '#374151',
      cursor: 'pointer',
      appearance: 'none',
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3 5L6 8L9 5' stroke='%236b7280' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 12px center',
      outline: 'none',
      minWidth: '200px',
      textIndent: '0px'
    },
    main: {
      padding: '32px',
      overflowY: 'auto',
      flex: 1
    },
    tableContainer: {
      background: 'white',
      borderRadius: '12px',
      border: '1px solid #e5e7eb',
      overflow: 'hidden'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    thead: {
      background: '#f9fafb',
      borderBottom: '1px solid #e5e7eb'
    },
    th: {
      padding: '14px 20px',
      textAlign: 'left',
      fontSize: '12px',
      fontWeight: '600',
      color: '#6b7280',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    tbody: {},
    tr: {
      borderBottom: '1px solid #f3f4f6',
      transition: 'background 0.2s'
    },
    td: {
      padding: '16px 20px',
      fontSize: '14px',
      color: '#374151'
    },
    employeeCell: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    employeeAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      objectFit: 'cover',
      flexShrink: 0
    },
    employeeInfo: {
      display: 'flex',
      flexDirection: 'column'
    },
    employeeName: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#111827',
      margin: 0
    },
    employeeEmail: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0
    },
    employeeId: {
      fontSize: '14px',
      color: '#374151',
      fontWeight: '500'
    },
    departmentBadge: {
      display: 'inline-block',
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500'
    },
    statusIndicator: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '13px',
      color: '#374151'
    },
    statusDot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      flexShrink: 0
    },
    teams: {
      fontSize: '13px',
      color: '#6b7280'
    },
    actionsCell: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    actionButton: {
      width: '32px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid #e5e7eb',
      borderRadius: '6px',
      background: 'white',
      color: '#6b7280',
      cursor: 'pointer',
      transition: 'all 0.2s'
    }
  };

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
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Teams
              </div>
            </li>
            <li style={styles.navItem}>
              <div style={{...styles.navLink, ...styles.navLinkActive}}>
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
            <img src={avatarJA} alt="John Anderson" style={styles.avatar} />
            <div style={styles.profileInfo}>
              <p style={styles.profileName}>John Anderson</p>
              <p style={styles.profileRole}>Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={styles.pageTitle}>Employees</h1>
          <button 
            style={styles.addButton}
            onClick={() => navigate('/add-employee')}
            onMouseEnter={(e) => e.target.style.background = '#5558e3'}
            onMouseLeave={(e) => e.target.style.background = '#6366f1'}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Employee
          </button>
        </header>

        {/* Filters Section */}
        <div style={styles.filtersSection}>
          <div style={styles.filtersRow}>
            <div style={styles.searchBox}>
              <svg style={styles.searchIcon} width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search employees..."
                style={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
            
            <select style={styles.filterSelect}>
              <option>Department</option>
              <option>Engineering</option>
              <option>Design</option>
              <option>Marketing</option>
              <option>Sales</option>
            </select>
            
            <select style={styles.filterSelect}>
              <option>Seniority Level</option>
              <option>Junior</option>
              <option>Mid</option>
              <option>Senior</option>
              <option>Lead</option>
            </select>
            
            <select style={styles.filterSelect}>
              <option>Availability</option>
              <option>Available</option>
              <option>Busy</option>
              <option>On Leave</option>
            </select>
          </div>
        </div>

        {/* Main */}
        <main style={styles.main}>
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead style={styles.thead}>
                <tr>
                  <th style={styles.th}>Employee</th>
                  <th style={styles.th}>Employee ID</th>
                  <th style={styles.th}>Department</th>
                  <th style={styles.th}>Seniority</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Teams</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody style={styles.tbody}>
                {employees.map((employee, index) => (
                  <tr 
                    key={employee.id}
                    style={styles.tr}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={styles.td}>
                      <div style={styles.employeeCell}>
                        <img 
                          src={employee.avatar} 
                          alt={employee.name}
                          style={styles.employeeAvatar}
                        />
                        <div style={styles.employeeInfo}>
                          <p style={styles.employeeName}>{employee.name}</p>
                          <p style={styles.employeeEmail}>{employee.email}</p>
                        </div>
                      </div>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.employeeId}>{employee.employeeId}</span>
                    </td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.departmentBadge,
                        background: employee.departmentColor,
                        color: employee.departmentTextColor
                      }}>
                        {employee.department}
                      </span>
                    </td>
                    <td style={styles.td}>{employee.seniority}</td>
                    <td style={styles.td}>
                      <div style={styles.statusIndicator}>
                        <span style={{
                          ...styles.statusDot,
                          background: employee.statusColor
                        }}></span>
                        {employee.status}
                      </div>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.teams}>{employee.teams}</span>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actionsCell}>
                        <button 
                          style={styles.actionButton}
                          onMouseEnter={(e) => {
                            e.target.style.borderColor = '#6366f1';
                            e.target.style.color = '#6366f1';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.borderColor = '#e5e7eb';
                            e.target.style.color = '#6b7280';
                          }}
                        >
                          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button 
                          style={styles.actionButton}
                          onMouseEnter={(e) => {
                            e.target.style.borderColor = '#6366f1';
                            e.target.style.color = '#6366f1';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.borderColor = '#e5e7eb';
                            e.target.style.color = '#6b7280';
                          }}
                        >
                          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Employees;