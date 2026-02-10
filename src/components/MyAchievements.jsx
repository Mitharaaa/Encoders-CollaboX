import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MyAchievements = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const achievements = [
    {
      id: 1,
      title: 'Top Performer',
      description: 'Achieved top performance amongst team in 2024',
      icon: '⭐',
      color: '#FCD34D',
      badge: 'Gold',
      badgeColor: '#FCD34D',
      earnedOn: 'Dec 05, 2024'
    },
    {
      id: 2,
      title: '100 Tasks Completed',
      description: 'Successfully completed 100 tasks with quality',
      icon: '✓',
      color: '#A78BFA',
      badge: 'Consistent',
      badgeColor: '#A78BFA',
      earnedOn: 'Dec 10, 2024'
    },
    {
      id: 3,
      title: 'On-Time Delivery Star',
      description: 'Delivered 50 projects on time without deadline',
      icon: '⏰',
      color: '#60A5FA',
      badge: 'Swift',
      badgeColor: '#60A5FA',
      earnedOn: 'Dec 15, 2024'
    },
    {
      id: 4,
      title: 'Speed Demon',
      description: 'Completed tasks 30% faster than average',
      icon: '⚡',
      color: '#34D399',
      badge: 'Speedy',
      badgeColor: '#34D399',
      earnedOn: 'Nov 28, 2024'
    },
    {
      id: 5,
      title: '30-Day Streak',
      description: 'Maintained perfect work consistency for 30 days',
      icon: '🔥',
      color: '#F87171',
      badge: 'Solid',
      badgeColor: '#F87171',
      earnedOn: 'Nov 30, 2024'
    },
    {
      id: 6,
      title: 'Code Master',
      description: 'Code quality improved when QR conditions',
      icon: '⚡',
      color: '#A78BFA',
      badge: 'Silver',
      badgeColor: '#A78BFA',
      earnedOn: 'Nov 15, 2024'
    },
    {
      id: 7,
      title: 'Team Player',
      description: 'Helped 20 team members successfully',
      icon: '❤️',
      color: '#F472B6',
      badge: 'Bronze',
      badgeColor: '#F472B6',
      earnedOn: 'Nov 12, 2024'
    },
    {
      id: 8,
      title: 'Quality Champion',
      description: 'Maintained 99% code quality in all tasks',
      icon: '🏆',
      color: '#FB923C',
      badge: 'Gold',
      badgeColor: '#FB923C',
      earnedOn: 'Oct 28, 2024'
    },
    {
      id: 9,
      title: 'Innovation Leader',
      description: 'Proposed 10 innovative tech improvements',
      icon: '💡',
      color: '#2DD4BF',
      badge: 'Silver',
      badgeColor: '#2DD4BF',
      earnedOn: 'Oct 12, 2024'
    },
    {
      id: 10,
      title: 'Communication Pro',
      description: 'Managed excellent communication across 40 projects',
      icon: '💬',
      color: '#22D3EE',
      badge: 'Bronze',
      badgeColor: '#22D3EE',
      earnedOn: 'Oct 5, 2024'
    },
    {
      id: 11,
      title: 'Early Adopter',
      description: 'Quickly integrated new tools into workflow features',
      icon: '✓',
      color: '#A78BFA',
      badge: 'Gold',
      badgeColor: '#A78BFA',
      earnedOn: 'Sep 20, 2024'
    },
    {
      id: 12,
      title: 'Goal Crusher',
      description: 'Exceeded quarterly performance goals by 30%',
      icon: '🎯',
      color: '#FCD34D',
      badge: 'Yellow',
      badgeColor: '#FCD34D',
      earnedOn: 'Sep 12, 2024'
    }
  ];

  const styles = {
    container: {
      minHeight: '100vh',
      background: '#f9fafb',
      padding: '40px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    header: {
      maxWidth: '1200px',
      margin: '0 auto 40px'
    },
    title: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 8px 0'
    },
    subtitle: {
      fontSize: '14px',
      color: '#6b7280',
      margin: 0
    },
    progressSection: {
      maxWidth: '1200px',
      margin: '0 auto 32px',
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    },
    progressHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '12px'
    },
    progressTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#374151',
      margin: 0
    },
    progressCount: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#7c3aed',
      margin: 0
    },
    progressBar: {
      width: '100%',
      height: '12px',
      background: '#e5e7eb',
      borderRadius: '6px',
      overflow: 'hidden',
      marginBottom: '8px'
    },
    progressFill: {
      height: '100%',
      background: 'linear-gradient(to right, #7c3aed, #a78bfa)',
      borderRadius: '6px',
      width: '60%'
    },
    progressText: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0
    },
    filterSection: {
      maxWidth: '1200px',
      margin: '0 auto 32px',
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
      alignItems: 'center'
    },
    filterButton: {
      padding: '8px 16px',
      fontSize: '14px',
      fontWeight: '500',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      background: 'white',
      color: '#374151',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    filterButtonActive: {
      padding: '8px 16px',
      fontSize: '14px',
      fontWeight: '500',
      border: '1px solid #7c3aed',
      borderRadius: '8px',
      background: '#7c3aed',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    sortBy: {
      marginLeft: 'auto',
      fontSize: '14px',
      color: '#6b7280',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    sortSelect: {
      padding: '6px 12px',
      fontSize: '14px',
      border: '1px solid #e5e7eb',
      borderRadius: '6px',
      background: 'white',
      color: '#374151',
      cursor: 'pointer'
    },
    achievementsGrid: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '24px'
    },
    achievementCard: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.2s',
      cursor: 'pointer',
      position: 'relative'
    },
    achievementHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '16px',
      marginBottom: '16px'
    },
    iconCircle: {
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      flexShrink: 0
    },
    achievementContent: {
      flex: 1
    },
    achievementTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 8px 0'
    },
    achievementDescription: {
      fontSize: '14px',
      color: '#6b7280',
      margin: '0 0 12px 0',
      lineHeight: '1.5'
    },
    achievementFooter: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    earnedDate: {
      fontSize: '13px',
      color: '#9ca3af',
      margin: 0
    },
    badge: {
      position: 'absolute',
      top: '16px',
      right: '16px',
      padding: '4px 12px',
      fontSize: '11px',
      fontWeight: '600',
      borderRadius: '12px',
      textTransform: 'uppercase'
    },
    buttonSection: {
      maxWidth: '1200px',
      margin: '40px auto 0',
      display: 'flex',
      gap: '12px',
      justifyContent: 'center'
    },
    backButton: {
      padding: '12px 24px',
      fontSize: '14px',
      fontWeight: '600',
      background: '#7c3aed',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    shareButton: {
      padding: '12px 24px',
      fontSize: '14px',
      fontWeight: '600',
      background: 'white',
      color: '#7c3aed',
      border: '1px solid #7c3aed',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>My Achievements</h1>
        <p style={styles.subtitle}>A record of your performance and milestones</p>
      </div>

      <div style={styles.progressSection}>
        <div style={styles.progressHeader}>
          <p style={styles.progressTitle}>Your Progress</p>
          <p style={styles.progressCount}>12/20</p>
        </div>
        <div style={styles.progressBar}>
          <div style={styles.progressFill}></div>
        </div>
        <p style={styles.progressText}>60% of all achievements unlocked</p>
      </div>

      <div style={styles.filterSection}>
        <button 
          style={activeFilter === 'All' ? styles.filterButtonActive : styles.filterButton}
          onClick={() => setActiveFilter('All')}
        >
          All
        </button>
        <button 
          style={activeFilter === 'Performance' ? styles.filterButtonActive : styles.filterButton}
          onClick={() => setActiveFilter('Performance')}
        >
          Performance
        </button>
        <button 
          style={activeFilter === 'Consistency' ? styles.filterButtonActive : styles.filterButton}
          onClick={() => setActiveFilter('Consistency')}
        >
          Consistency
        </button>
        <button 
          style={activeFilter === 'Skills' ? styles.filterButtonActive : styles.filterButton}
          onClick={() => setActiveFilter('Skills')}
        >
          Skills
        </button>
        <button 
          style={activeFilter === 'Milestones' ? styles.filterButtonActive : styles.filterButton}
          onClick={() => setActiveFilter('Milestones')}
        >
          Milestones
        </button>
        
        <div style={styles.sortBy}>
          <span>Sort by</span>
          <select style={styles.sortSelect}>
            <option>Recent</option>
            <option>Oldest</option>
            <option>Name</option>
          </select>
        </div>
      </div>

      <div style={styles.achievementsGrid}>
        {achievements.map((achievement) => (
          <div 
            key={achievement.id} 
            style={styles.achievementCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
            }}
          >
            <span 
              style={{
                ...styles.badge, 
                background: `${achievement.badgeColor}20`,
                color: achievement.badgeColor
              }}
            >
              {achievement.badge}
            </span>
            
            <div style={styles.achievementHeader}>
              <div style={{...styles.iconCircle, background: `${achievement.color}20`}}>
                <span>{achievement.icon}</span>
              </div>
              <div style={styles.achievementContent}>
                <h3 style={styles.achievementTitle}>{achievement.title}</h3>
              </div>
            </div>
            
            <p style={styles.achievementDescription}>{achievement.description}</p>
            
            <div style={styles.achievementFooter}>
              <p style={styles.earnedDate}>Earned on</p>
              <p style={{...styles.earnedDate, fontWeight: '500'}}>{achievement.earnedOn}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.buttonSection}>
        <button 
          style={styles.backButton}
          onClick={() => navigate('/dashboard-employee')}
          onMouseEnter={(e) => e.target.style.background = '#6d28d9'}
          onMouseLeave={(e) => e.target.style.background = '#7c3aed'}
        >
          <svg style={{width: '16px', height: '16px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Dashboard
        </button>
        <button 
          style={styles.shareButton}
          onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
          onMouseLeave={(e) => e.target.style.background = 'white'}
        >
          <svg style={{width: '16px', height: '16px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Share Achievement
        </button>
      </div>
    </div>
  );
};

export default MyAchievements;
