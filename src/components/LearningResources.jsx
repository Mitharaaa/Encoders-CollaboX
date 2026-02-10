import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png';

const LearningResources = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All categories');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [levelFilter, setLevelFilter] = useState('All Levels');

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
    filtersContainer: {
      display: 'flex',
      gap: '12px',
      marginBottom: '32px'
    },
    searchInput: {
      flex: 1,
      padding: '10px 16px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none'
    },
    select: {
      padding: '10px 16px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none',
      background: 'white',
      cursor: 'pointer',
      minWidth: '150px'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '20px'
    },
    featuredCard: {
      background: 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)',
      borderRadius: '12px',
      padding: '32px',
      marginBottom: '40px',
      display: 'flex',
      gap: '32px'
    },
    featuredImage: {
      width: '140px',
      height: '140px',
      borderRadius: '12px',
      flexShrink: 0,
      objectFit: 'cover'
    },
    featuredContent: {
      flex: 1
    },
    featuredTitle: {
      fontSize: '20px',
      fontWeight: '700',
      color: '#111827',
      margin: '0 0 12px 0'
    },
    featuredDescription: {
      fontSize: '14px',
      color: '#374151',
      lineHeight: '1.6',
      margin: '0 0 16px 0'
    },
    tagsContainer: {
      display: 'flex',
      gap: '8px',
      marginBottom: '12px'
    },
    tag: {
      padding: '4px 12px',
      background: 'white',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500',
      color: '#7c3aed'
    },
    metaInfo: {
      display: 'flex',
      gap: '16px',
      fontSize: '13px',
      color: '#6b7280',
      marginBottom: '16px'
    },
    startButton: {
      padding: '10px 24px',
      background: '#7c3aed',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    featuredBadge: {
      position: 'absolute',
      top: '24px',
      right: '24px',
      padding: '4px 12px',
      background: '#fef3c7',
      color: '#92400e',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '600'
    },
    recommendedSection: {
      marginBottom: '40px'
    },
    sectionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    viewAllLink: {
      fontSize: '14px',
      color: '#7c3aed',
      textDecoration: 'none',
      fontWeight: '500',
      cursor: 'pointer'
    },
    resourcesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px'
    },
    resourceCard: {
      background: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid #e5e7eb',
      transition: 'box-shadow 0.2s',
      cursor: 'pointer'
    },
    resourceImage: {
      width: '100%',
      height: '160px',
      borderRadius: '12px 12px 0 0',
      objectFit: 'cover'
    },
    resourceContent: {
      padding: '20px'
    },
    resourceTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 8px 0'
    },
    resourceDescription: {
      fontSize: '13px',
      color: '#6b7280',
      lineHeight: '1.5',
      margin: '0 0 16px 0'
    },
    resourceMeta: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '12px',
      color: '#9ca3af',
      marginBottom: '16px'
    },
    viewResourceButton: {
      width: '100%',
      padding: '10px',
      background: '#7c3aed',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    allResourcesSection: {
      marginBottom: '40px'
    },
    loadMoreButton: {
      display: 'block',
      margin: '24px auto 0',
      padding: '10px 24px',
      background: 'white',
      color: '#374151',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    savedResourcesSection: {
      marginBottom: '40px'
    },
    savedResourceCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid #e5e7eb',
      transition: 'box-shadow 0.2s',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    },
    savedResourceHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '16px'
    },
    savedResourceIcon: {
      width: '48px',
      height: '48px',
      borderRadius: '8px',
      flexShrink: 0,
      objectFit: 'cover'
    },
    savedResourceInfo: {
      flex: 1
    },
    savedResourceTitle: {
      fontSize: '15px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    savedResourceDate: {
      fontSize: '12px',
      color: '#9ca3af',
      margin: 0
    },
    continueButton: {
      width: '100%',
      padding: '10px',
      background: '#7c3aed',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s'
    }
  };

  const resources = [
    {
      id: 1,
      title: 'Novel Best Practices 2024',
      description: 'Industry-standard Novel patterns and performance optimization techniques.',
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop&crop=entropy',
      tags: ['Novel', 'Best practice'],
      duration: '3.5 hours',
      enrolled: 234
    },
    {
      id: 2,
      title: 'UI/UX Design Fundamentals',
      description: 'Get the core principles of user interface and experience design.',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop&crop=entropy',
      tags: ['Design', 'UI/UX'],
      duration: '5 hours',
      enrolled: 456
    },
    {
      id: 3,
      title: 'Enterprise-level Security',
      description: 'Master advanced security practices for enterprise applications.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop&crop=entropy',
      tags: ['Security', 'Enterprise'],
      duration: '4 hours',
      enrolled: 189
    }
  ];

  const allResources = [
    {
      id: 1,
      title: 'SQL Database Optimization',
      description: 'Advanced techniques for optimizing database queries and improving performance.',
      image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&h=400&fit=crop&crop=entropy',
      tags: ['Database', 'Advanced'],
      duration: '3.5 hours'
    },
    {
      id: 2,
      title: 'Project Management Essentials',
      description: 'Master the fundamentals for project planning and problem.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop&crop=entropy',
      tags: ['PM Content', 'Beginner'],
      duration: '4 hours'
    },
    {
      id: 3,
      title: 'Figma for Developers',
      description: 'Learn the essentials of Figma for design and development with Figma workflows.',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=600&h=400&fit=crop&crop=entropy',
      tags: ['Design', 'Intermediate'],
      duration: '2.5 hours'
    },
    {
      id: 4,
      title: 'Creative Problem Solving',
      description: 'Develop innovative thinking and problem-solving techniques.',
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&h=400&fit=crop&crop=entropy',
      tags: ['Soft Skills', 'Intermediate'],
      duration: '3.5 hours'
    },
    {
      id: 5,
      title: 'Cybersecurity Fundamentals',
      description: 'Essential security practices for modern software development.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop&crop=entropy',
      tags: ['Technical', 'Beginner'],
      duration: '4 hours'
    },
    {
      id: 6,
      title: 'Building High-Performance Teams',
      description: 'Strategies for building and managing effective teams.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop&crop=entropy',
      tags: ['Management', 'Intermediate'],
      duration: '3 hours'
    }
  ];

  const savedResources = [
    {
      id: 1,
      title: 'React Best Practices 2024',
      date: 'Saved 3 days ago',
      icon: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=400&fit=crop&crop=entropy'
    },
    {
      id: 2,
      title: 'Effective Communication Skills',
      date: 'Saved 1 week ago',
      icon: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=400&fit=crop&crop=entropy'
    },
    {
      id: 3,
      title: 'Project Management Essentials',
      date: 'Saved 2 weeks ago',
      icon: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=400&fit=crop&crop=entropy'
    }
  ];

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.logoSection}>
          <div style={styles.logo}>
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
              <a href="/preferences" style={styles.navLinkActive}>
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
          <h1 style={styles.title}>Learning Resources</h1>
          <p style={styles.subtitle}>Upskill with courses, guides, and training documentation</p>
        </div>

        {/* Filters */}
        <div style={styles.filtersContainer}>
          <input
            type="text"
            placeholder="Search Resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={styles.select}
          >
            <option>All categories</option>
            <option>Design</option>
            <option>Development</option>
            <option>Management</option>
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            style={styles.select}
          >
            <option>All Types</option>
            <option>Video</option>
            <option>Article</option>
            <option>Course</option>
          </select>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            style={styles.select}
          >
            <option>All Levels</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        {/* Featured Resource */}
        <div>
          <h2 style={styles.sectionTitle}>Featured Resources</h2>
          <div style={{position: 'relative'}}>
            <div style={styles.featuredCard}>
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=400&fit=crop&crop=entropy" 
                alt="Advanced Team Leadership Masterclass" 
                style={styles.featuredImage} 
              />
              <div style={styles.featuredContent}>
                <h3 style={styles.featuredTitle}>Advanced Team Leadership Masterclass</h3>
                <p style={styles.featuredDescription}>
                  Learn proven strategies for leading high-performing teams, managing conflicts, and driving results in modern organizations.
                </p>
                <div style={styles.tagsContainer}>
                  <span style={styles.tag}>Management</span>
                  <span style={styles.tag}>Advanced</span>
                </div>
                <div style={styles.metaInfo}>
                  <span>8 hours</span>
                  <span>733 enrolled</span>
                </div>
                <button 
                  style={styles.startButton}
                  onMouseEnter={(e) => e.target.style.background = '#6d28d9'}
                  onMouseLeave={(e) => e.target.style.background = '#7c3aed'}
                >
                  Start Learning
                </button>
              </div>
            </div>
            <span style={styles.featuredBadge}>Featured</span>
          </div>
        </div>

        {/* Recommended Resources */}
        <div style={styles.recommendedSection}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Recommended for You</h2>
            <a style={styles.viewAllLink}>View all</a>
          </div>
          <div style={styles.resourcesGrid}>
            {resources.map((resource) => (
              <div 
                key={resource.id} 
                style={styles.resourceCard}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
              >
                <img src={resource.image} alt={resource.title} style={styles.resourceImage} />
                <div style={styles.resourceContent}>
                  <h3 style={styles.resourceTitle}>{resource.title}</h3>
                  <p style={styles.resourceDescription}>{resource.description}</p>
                  <div style={styles.tagsContainer}>
                    {resource.tags.map((tag, index) => (
                      <span key={index} style={styles.tag}>{tag}</span>
                    ))}
                  </div>
                  <div style={styles.resourceMeta}>
                    <span>{resource.duration}</span>
                    <span>{resource.enrolled} enrolled</span>
                  </div>
                  <button 
                    style={styles.viewResourceButton}
                    onMouseEnter={(e) => e.target.style.background = '#6d28d9'}
                    onMouseLeave={(e) => e.target.style.background = '#7c3aed'}
                  >
                    View Resource
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Resources Section */}
        <div style={styles.allResourcesSection}>
          <h2 style={styles.sectionTitle}>All Resources</h2>
          <div style={styles.resourcesGrid}>
            {allResources.map((resource) => (
              <div 
                key={resource.id} 
                style={styles.resourceCard}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
              >
                <img src={resource.image} alt={resource.title} style={styles.resourceImage} />
                <div style={styles.resourceContent}>
                  <h3 style={styles.resourceTitle}>{resource.title}</h3>
                  <p style={styles.resourceDescription}>{resource.description}</p>
                  <div style={styles.tagsContainer}>
                    {resource.tags.map((tag, index) => (
                      <span key={index} style={styles.tag}>{tag}</span>
                    ))}
                  </div>
                  <div style={styles.resourceMeta}>
                    <span>{resource.duration}</span>
                  </div>
                  <button 
                    style={styles.viewResourceButton}
                    onMouseEnter={(e) => e.target.style.background = '#6d28d9'}
                    onMouseLeave={(e) => e.target.style.background = '#7c3aed'}
                  >
                    View Resource
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button 
            style={styles.loadMoreButton}
            onMouseEnter={(e) => {
              e.target.style.background = '#f9fafb';
              e.target.style.borderColor = '#9ca3af';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'white';
              e.target.style.borderColor = '#d1d5db';
            }}
          >
            Load more resources
          </button>
        </div>

        {/* Saved Resources Section */}
        <div style={styles.savedResourcesSection}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Saved Resources</h2>
            <a style={styles.viewAllLink}>View all</a>
          </div>
          <div style={styles.resourcesGrid}>
            {savedResources.map((resource) => (
              <div 
                key={resource.id} 
                style={styles.savedResourceCard}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
              >
                <div style={styles.savedResourceHeader}>
                  <img 
                    src={resource.icon} 
                    alt={resource.title} 
                    style={styles.savedResourceIcon}
                  />
                  <div style={styles.savedResourceInfo}>
                    <h3 style={styles.savedResourceTitle}>{resource.title}</h3>
                    <p style={styles.savedResourceDate}>{resource.date}</p>
                  </div>
                </div>
                <button 
                  style={styles.continueButton}
                  onMouseEnter={(e) => e.target.style.background = '#6d28d9'}
                  onMouseLeave={(e) => e.target.style.background = '#7c3aed'}
                >
                  Continue Learning
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningResources;
