import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './logo.png'; // Import the logo

export default function About() {
  const navigate = useNavigate();

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'white',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 48px',
      background: 'white',
      borderBottom: '1px solid #f3f4f6'
    },
    logo: {
      display: 'flex',
      alignItems: 'left',
      gap: '12px',
      cursor: 'pointer'
    },
    logoImage: {
      height: '50px',
      width: 'auto'
    },
    logoText: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#111827'
    },
    nav: {
      display: 'flex',
      gap: '32px',
      alignItems: 'center'
    },
    navLink: {
      fontSize: '14px',
      color: '#6b7280',
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'color 0.3s',
      fontWeight: '500'
    },
    headerButtons: {
      display: 'flex',
      gap: '12px'
    },
    signInButton: {
      padding: '8px 20px',
      color: '#7c3aed',
      fontWeight: '600',
      borderRadius: '8px',
      border: '1px solid #e5e7eb',
      background: 'white',
      cursor: 'pointer',
      transition: 'all 0.3s',
      fontSize: '14px'
    },
    registerButton: {
      padding: '8px 20px',
      background: 'linear-gradient(to right, #7c3aed, #6d28d9)',
      color: 'white',
      fontWeight: '600',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s',
      fontSize: '14px'
    },
    heroSection: {
      padding: '80px 48px',
      textAlign: 'center',
      background: 'white'
    },
    heroTitle: {
      fontSize: '56px',
      fontWeight: 'bold',
      margin: '0 0 24px 0',
      background: 'linear-gradient(to right, #7c3aed, #a855f7)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    heroSubtitle: {
      fontSize: '16px',
      color: '#6b7280',
      lineHeight: '1.8',
      maxWidth: '800px',
      margin: '0 auto'
    },
    missionSection: {
      padding: '80px 48px',
      background: '#f9fafb',
      textAlign: 'center'
    },
    sectionTitle: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 16px 0'
    },
    sectionSubtitle: {
      fontSize: '16px',
      color: '#6b7280',
      lineHeight: '1.8',
      maxWidth: '700px',
      margin: '0 auto 48px auto'
    },
    missionCards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '24px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    missionCard: {
      background: 'white',
      padding: '40px 32px',
      borderRadius: '16px',
      textAlign: 'center',
      border: '1px solid #f3f4f6',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
      transition: 'all 0.3s'
    },
    missionIcon: {
      width: '56px',
      height: '56px',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      borderRadius: '12px',
      margin: '0 auto 20px auto'
    },
    missionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 12px 0'
    },
    missionDescription: {
      fontSize: '14px',
      color: '#6b7280',
      lineHeight: '1.6',
      margin: 0
    },
    problemSolutionSection: {
      padding: '80px 48px',
      background: 'white'
    },
    problemSolutionGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '32px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    problemCard: {
      background: '#fef2f2',
      padding: '40px',
      borderRadius: '16px',
      border: '1px solid #fee2e2'
    },
    solutionCard: {
      background: '#f0f9ff',
      padding: '40px',
      borderRadius: '16px',
      border: '1px solid #dbeafe'
    },
    cardHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '24px'
    },
    cardIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    problemIcon: {
      background: '#fecaca'
    },
    solutionIcon: {
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)'
    },
    cardTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    },
    itemsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    item: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    },
    itemTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    itemDescription: {
      fontSize: '14px',
      color: '#6b7280',
      lineHeight: '1.6',
      margin: 0
    },
    whyChooseSection: {
      padding: '80px 48px',
      background: '#f9fafb',
      textAlign: 'center'
    },
    whyChooseCards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '24px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    whyChooseCard: {
      background: 'white',
      padding: '32px 24px',
      borderRadius: '16px',
      textAlign: 'left',
      border: '1px solid #f3f4f6',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
      transition: 'all 0.3s'
    },
    featureIcon: {
      width: '48px',
      height: '48px',
      background: 'linear-gradient(to bottom right, #7c3aed, #6d28d9)',
      borderRadius: '10px',
      marginBottom: '20px'
    },
    featureTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0 0 12px 0'
    },
    featureDescription: {
      fontSize: '14px',
      color: '#6b7280',
      lineHeight: '1.6',
      margin: 0
    },
    ctaSection: {
      padding: '80px 48px',
      background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
      textAlign: 'center'
    },
    ctaContent: {
      maxWidth: '800px',
      margin: '0 auto'
    },
    ctaTitle: {
      fontSize: '40px',
      fontWeight: 'bold',
      color: 'white',
      margin: '0 0 16px 0'
    },
    ctaSubtitle: {
      fontSize: '16px',
      color: 'rgba(255, 255, 255, 0.9)',
      lineHeight: '1.8',
      margin: '0 0 32px 0'
    },
    ctaButtons: {
      display: 'flex',
      gap: '16px',
      justifyContent: 'center'
    },
    ctaRegisterButton: {
      padding: '14px 32px',
      background: 'white',
      color: '#7c3aed',
      fontSize: '16px',
      fontWeight: '600',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s'
    },
    ctaSignInButton: {
      padding: '14px 32px',
      background: 'transparent',
      color: 'white',
      fontSize: '16px',
      fontWeight: '600',
      border: '2px solid white',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s'
    },
    footer: {
      padding: '48px 48px 32px 48px',
      background: '#1f2937',
      color: 'white'
    },
    footerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr',
      gap: '48px',
      marginBottom: '32px'
    },
    footerBrand: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    footerLogo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    footerLogoImage: {
      height: '40px',
      width: 'auto'
    },
    footerLogoText: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: 'white'
    },
    footerDescription: {
      fontSize: '14px',
      color: '#9ca3af',
      lineHeight: '1.6',
      margin: 0
    },
    footerSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    },
    footerSectionTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: 'white',
      margin: '0 0 8px 0'
    },
    footerLink: {
      fontSize: '14px',
      color: '#9ca3af',
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'color 0.3s'
    },
    footerBottom: {
      paddingTop: '24px',
      borderTop: '1px solid #374151',
      textAlign: 'center'
    },
    footerCopyright: {
      fontSize: '14px',
      color: '#6b7280',
      margin: 0
    },
    socialIcons: {
      display: 'flex',
      gap: '12px'
    },
    socialIcon: {
      width: '36px',
      height: '36px',
      background: '#374151',
      borderRadius: '6px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s'
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo} onClick={() => navigate('/')}>
          <img src={logo} alt="CollaboX Logo" style={styles.logoImage} />
         </div>
        <nav style={styles.nav}>
          <a 
            style={styles.navLink}
            onClick={() => navigate('/')}
            onMouseEnter={(e) => e.target.style.color = '#111827'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            Home
          </a>
          <a 
            style={styles.navLink}
            onClick={() => navigate('/about')}
            onMouseEnter={(e) => e.target.style.color = '#111827'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            About
          </a>
          <a 
            style={styles.navLink}
            onClick={() => navigate('/features')}
            onMouseEnter={(e) => e.target.style.color = '#111827'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            Features
          </a>
          <a 
            style={styles.navLink}
            onClick={() => navigate('/contact')}
            onMouseEnter={(e) => e.target.style.color = '#111827'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            Contact
          </a>
        </nav>
        <div style={styles.headerButtons}>
          <button 
            style={styles.signInButton}
            onClick={() => navigate('/signin')}
            onMouseEnter={(e) => e.target.style.borderColor = '#7c3aed'}
            onMouseLeave={(e) => e.target.style.borderColor = '#e5e7eb'}
          >
            Sign In
          </button>
          <button 
            style={styles.registerButton}
            onClick={() => navigate('/register')}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Register
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section style={styles.heroSection}>
        <h1 style={styles.heroTitle}>About CollaboX</h1>
        <p style={styles.heroSubtitle}>
          Transforming team formation through intelligent, data-driven matching that ensures<br />
          fairness, transparency, and optimal project outcomes for every organization.
        </p>
      </section>

      {/* Our Mission Section */}
      <section style={styles.missionSection}>
        <h2 style={styles.sectionTitle}>Our Mission</h2>
        <p style={styles.sectionSubtitle}>
          To revolutionize how teams are formed by eliminating bias, ensuring fairness, and<br />
          leveraging AI to create high-performing teams that drive successful project execution.
        </p>
        <div style={styles.missionCards}>
          <div 
            style={styles.missionCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
            }}
          >
            <div style={styles.missionIcon}></div>
            <h3 style={styles.missionTitle}>Fairness First</h3>
            <p style={styles.missionDescription}>
              Eliminate unconscious bias and ensure every team member has equal opportunity for growth and contribution.
            </p>
          </div>

          <div 
            style={styles.missionCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
            }}
          >
            <div style={styles.missionIcon}></div>
            <h3 style={styles.missionTitle}>Full Transparency</h3>
            <p style={styles.missionDescription}>
              Provide clear insights into team formation decisions with explainable AI and success score visibility.
            </p>
          </div>

          <div 
            style={styles.missionCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
            }}
          >
            <div style={styles.missionIcon}></div>
            <h3 style={styles.missionTitle}>Smart Execution</h3>
            <p style={styles.missionDescription}>
              Optimize project outcomes through intelligent matching that considers skills, experience, and team dynamics.
            </p>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section style={styles.problemSolutionSection}>
        <div style={styles.problemSolutionGrid}>
          {/* The Problem We Solve */}
          <div style={styles.problemCard}>
            <div style={styles.cardHeader}>
              <div style={{...styles.cardIcon, ...styles.problemIcon}}></div>
              <h2 style={styles.cardTitle}>The Problem We Solve</h2>
            </div>
            <div style={styles.itemsList}>
              <div style={styles.item}>
                <h4 style={styles.itemTitle}>Manual Team Formation</h4>
                <p style={styles.itemDescription}>
                  Time-consuming processes that rely on gut feeling rather than data-driven insights.
                </p>
              </div>
              <div style={styles.item}>
                <h4 style={styles.itemTitle}>Unconscious Bias</h4>
                <p style={styles.itemDescription}>
                  Hidden biases in team selection that lead to unfair opportunities and suboptimal team composition.
                </p>
              </div>
              <div style={styles.item}>
                <h4 style={styles.itemTitle}>Lack of Transparency</h4>
                <p style={styles.itemDescription}>
                  Employees left wondering why they were or weren't selected for specific projects.
                </p>
              </div>
              <div style={styles.item}>
                <h4 style={styles.itemTitle}>Inefficient Resource Allocation</h4>
                <p style={styles.itemDescription}>
                  Mismatched skills and experience leading to project delays and poor outcomes.
                </p>
              </div>
            </div>
          </div>

          {/* Our Solution */}
          <div style={styles.solutionCard}>
            <div style={styles.cardHeader}>
              <div style={{...styles.cardIcon, ...styles.solutionIcon}}></div>
              <h2 style={styles.cardTitle}>Our Solution</h2>
            </div>
            <div style={styles.itemsList}>
              <div style={styles.item}>
                <h4 style={styles.itemTitle}>AI-Powered Matching</h4>
                <p style={styles.itemDescription}>
                  Advanced algorithms analyze skills, experience, and project requirements to create optimal teams in seconds.
                </p>
              </div>
              <div style={styles.item}>
                <h4 style={styles.itemTitle}>Success Score Transparency</h4>
                <p style={styles.itemDescription}>
                  Clear visibility into why team members were selected with explainable AI insights.
                </p>
              </div>
              <div style={styles.item}>
                <h4 style={styles.itemTitle}>Centralized Dashboards</h4>
                <p style={styles.itemDescription}>
                  Unified view for managers and employees to track projects, teams, and performance metrics.
                </p>
              </div>
              <div style={styles.item}>
                <h4 style={styles.itemTitle}>Real-time Monitoring</h4>
                <p style={styles.itemDescription}>
                  Continuous tracking and insights to ensure teams stay on track and achieve project goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose CollaboX Section */}
      <section style={styles.whyChooseSection}>
        <h2 style={styles.sectionTitle}>Why Choose CollaboX</h2>
        <p style={styles.sectionSubtitle}>
          Built for modern organizations that value data-driven decisions, fairness, and<br />
          exceptional project outcomes.
        </p>
        <div style={styles.whyChooseCards}>
          <div 
            style={styles.whyChooseCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
            }}
          >
            <div style={styles.featureIcon}></div>
            <h3 style={styles.featureTitle}>AI Accuracy</h3>
            <p style={styles.featureDescription}>
              Advanced machine learning ensures 95%+ accuracy in team matching and success prediction.
            </p>
          </div>

          <div 
            style={styles.whyChooseCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
            }}
          >
            <div style={styles.featureIcon}></div>
            <h3 style={styles.featureTitle}>Lightning Fast</h3>
            <p style={styles.featureDescription}>
              Generate optimal teams in seconds, not days. Reduce formation time by 90%.
            </p>
          </div>

          <div 
            style={styles.whyChooseCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
            }}
          >
            <div style={styles.featureIcon}></div>
            <h3 style={styles.featureTitle}>Full Transparency</h3>
            <p style={styles.featureDescription}>
              Explainable AI provides clear reasoning for every team formation decision.
            </p>
          </div>

          <div 
            style={styles.whyChooseCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
            }}
          >
            <div style={styles.featureIcon}></div>
            <h3 style={styles.featureTitle}>Scalable Growth</h3>
            <p style={styles.featureDescription}>
              From small teams to enterprise organizations, CollaboX scales with your needs.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>Start Building Better Teams</h2>
          <p style={styles.ctaSubtitle}>
            Join forward-thinking organizations using CollaboX to transform their team<br />
            formation process.
          </p>
          <div style={styles.ctaButtons}>
            <button 
              style={styles.ctaRegisterButton}
              onClick={() => navigate('/register')}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Register Now
            </button>
            <button 
              style={styles.ctaSignInButton}
              onClick={() => navigate('/signin')}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
              }}
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerBrand}>
            <div style={styles.footerLogo}>
              <img src={logo} alt="CollaboX Logo" style={styles.footerLogoImage} />
              
            </div>
            <p style={styles.footerDescription}>
              Intelligent team formation system powered by AI. Build better teams, achieve better outcomes.
            </p>
            <div style={styles.socialIcons}>
              <div 
                style={styles.socialIcon}
                onMouseEnter={(e) => e.target.style.background = '#7c3aed'}
                onMouseLeave={(e) => e.target.style.background = '#374151'}
              ></div>
              <div 
                style={styles.socialIcon}
                onMouseEnter={(e) => e.target.style.background = '#7c3aed'}
                onMouseLeave={(e) => e.target.style.background = '#374151'}
              ></div>
            </div>
          </div>

          <div style={styles.footerSection}>
            <h4 style={styles.footerSectionTitle}>Quick Links</h4>
            <a 
              style={styles.footerLink}
              onClick={() => navigate('/about')}
              onMouseEnter={(e) => e.target.style.color = 'white'}
              onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
            >
              About System
            </a>
            <a 
              style={styles.footerLink}
              onClick={() => navigate('/features')}
              onMouseEnter={(e) => e.target.style.color = 'white'}
              onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
            >
              Features
            </a>
            <a 
              style={styles.footerLink}
              onClick={() => navigate('/contact')}
              onMouseEnter={(e) => e.target.style.color = 'white'}
              onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
            >
              Contact
            </a>
          </div>

          <div style={styles.footerSection}>
            <h4 style={styles.footerSectionTitle}>Connect</h4>
            <p style={styles.footerDescription}>
              Get in touch with our team for support and inquiries.
            </p>
          </div>
        </div>

        <div style={styles.footerBottom}>
          <p style={styles.footerCopyright}>
            © 2024 CollaboX. All rights reserved. Intelligent Team Formation System.
          </p>
        </div>
      </footer>
    </div>
  );
}