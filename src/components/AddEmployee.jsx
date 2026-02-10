import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddEmployee = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('manual'); // 'manual' or 'excel'
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    employeeId: '',
    department: '',
    seniority: '',
    status: 'Available'
  });
  const [selectedTeams, setSelectedTeams] = useState([]);

  const teams = [
    'Frontend Development Team',
    'Backend Development Team',
    'UI/UX Design Team',
    'Marketing Team'
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleTeamToggle = (team) => {
    if (selectedTeams.includes(team)) {
      setSelectedTeams(selectedTeams.filter(t => t !== team));
    } else {
      setSelectedTeams([...selectedTeams, team]);
    }
  };

  const handleSubmit = () => {
    console.log('Form data:', formData);
    console.log('Selected teams:', selectedTeams);
    navigate('/employees');
  };

  const handleCancel = () => {
    navigate('/employees');
  };

  const styles = {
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
      zIndex: 1000,
      padding: '20px'
    },
    modal: {
      background: 'white',
      borderRadius: '16px',
      width: '100%',
      maxWidth: '600px',
      maxHeight: '90vh',
      overflowY: 'auto',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    header: {
      padding: '24px 24px 20px 24px',
      borderBottom: '1px solid #e5e7eb'
    },
    title: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    subtitle: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    },
    tabs: {
      display: 'flex',
      borderBottom: '2px solid #e5e7eb',
      padding: '0 24px'
    },
    tab: {
      flex: 1,
      padding: '12px 16px',
      background: 'none',
      border: 'none',
      borderBottom: '2px solid transparent',
      fontSize: '14px',
      fontWeight: '500',
      color: '#6b7280',
      cursor: 'pointer',
      marginBottom: '-2px',
      transition: 'all 0.2s'
    },
    tabActive: {
      color: '#6366f1',
      borderBottomColor: '#6366f1'
    },
    content: {
      padding: '24px'
    },
    photoSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '24px'
    },
    photoPlaceholder: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      background: '#f3f4f6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      flexShrink: 0
    },
    uploadIcon: {
      position: 'absolute',
      bottom: '0',
      right: '0',
      width: '28px',
      height: '28px',
      background: '#6366f1',
      borderRadius: '50%',
      border: '3px solid white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    },
    photoInfo: {
      flex: 1
    },
    photoTitle: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    photoSubtitle: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px',
      marginBottom: '16px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column'
    },
    formGroupFull: {
      gridColumn: '1 / -1'
    },
    label: {
      fontSize: '13px',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '6px'
    },
    required: {
      color: '#ef4444'
    },
    input: {
      padding: '10px 12px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none',
      transition: 'border-color 0.2s'
    },
    select: {
      padding: '10px 12px',
      fontSize: '14px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      outline: 'none',
      background: 'white',
      cursor: 'pointer',
      appearance: 'none',
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3 5L6 8L9 5' stroke='%236b7280' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 12px center',
      paddingRight: '36px'
    },
    radioGroup: {
      display: 'flex',
      gap: '24px',
      marginTop: '6px'
    },
    radioOption: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer'
    },
    radioInput: {
      width: '16px',
      height: '16px',
      cursor: 'pointer',
      accentColor: '#6366f1'
    },
    radioLabel: {
      fontSize: '14px',
      color: '#374151',
      cursor: 'pointer'
    },
    teamsSection: {
      marginTop: '20px'
    },
    teamsTitle: {
      fontSize: '13px',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '8px'
    },
    teamsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      marginBottom: '8px'
    },
    teamItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 12px',
      background: '#f9fafb',
      borderRadius: '6px',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    checkbox: {
      width: '16px',
      height: '16px',
      cursor: 'pointer',
      accentColor: '#6366f1'
    },
    teamLabel: {
      fontSize: '13px',
      color: '#374151',
      cursor: 'pointer'
    },
    teamsHint: {
      fontSize: '12px',
      color: '#9ca3af',
      fontStyle: 'italic'
    },
    footer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: '12px',
      padding: '16px 24px',
      borderTop: '1px solid #e5e7eb'
    },
    cancelButton: {
      padding: '10px 20px',
      background: 'white',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    saveButton: {
      padding: '10px 24px',
      background: '#6366f1',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    uploadArea: {
      padding: '40px',
      border: '2px dashed #d1d5db',
      borderRadius: '12px',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    uploadIcon2: {
      width: '48px',
      height: '48px',
      margin: '0 auto 12px',
      background: '#f3f4f6',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    uploadTitle: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#111827',
      margin: '0 0 4px 0'
    },
    uploadSubtitle: {
      fontSize: '13px',
      color: '#6b7280',
      margin: 0
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        {/* Header */}
        <div style={styles.header}>
          <h2 style={styles.title}>Add Employee</h2>
          <p style={styles.subtitle}>Add a single employee manually or upload an Excel file</p>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            style={{
              ...styles.tab,
              ...(activeTab === 'manual' ? styles.tabActive : {})
            }}
            onClick={() => setActiveTab('manual')}
          >
            Add Manually
          </button>
          <button
            style={{
              ...styles.tab,
              ...(activeTab === 'excel' ? styles.tabActive : {})
            }}
            onClick={() => setActiveTab('excel')}
          >
            Upload Excel
          </button>
        </div>

        {/* Content */}
        <div style={styles.content}>
          {activeTab === 'manual' ? (
            <>
              {/* Profile Photo */}
              <div style={styles.photoSection}>
                <div style={styles.photoPlaceholder}>
                  <svg width="40" height="40" fill="none" stroke="#9ca3af" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <div style={styles.uploadIcon}>
                    <svg width="14" height="14" fill="none" stroke="white" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </div>
                <div style={styles.photoInfo}>
                  <p style={styles.photoTitle}>Profile Photo</p>
                  <p style={styles.photoSubtitle}>Upload a professional photo (JPG, PNG)<br />Recommended: 400x400px, Max 2MB</p>
                </div>
              </div>

              {/* Form Fields */}
              <div style={styles.formGrid}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Full Name <span style={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    style={styles.input}
                    value={formData.fullName}
                    onChange={handleInputChange}
                    onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Email Address <span style={styles.required}>*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    style={styles.input}
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Employee ID <span style={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    name="employeeId"
                    style={styles.input}
                    value={formData.employeeId}
                    onChange={handleInputChange}
                    onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Department <span style={styles.required}>*</span>
                  </label>
                  <select
                    name="department"
                    style={styles.select}
                    value={formData.department}
                    onChange={handleInputChange}
                    onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  >
                    <option value="">Select Department</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Seniority Level <span style={styles.required}>*</span>
                  </label>
                  <select
                    name="seniority"
                    style={styles.select}
                    value={formData.seniority}
                    onChange={handleInputChange}
                    onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                  >
                    <option value="">Select Seniority</option>
                    <option value="Junior">Junior</option>
                    <option value="Mid">Mid</option>
                    <option value="Senior">Senior</option>
                    <option value="Lead">Lead</option>
                  </select>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Status <span style={styles.required}>*</span>
                  </label>
                  <div style={styles.radioGroup}>
                    <label style={styles.radioOption}>
                      <input
                        type="radio"
                        name="status"
                        value="Available"
                        checked={formData.status === 'Available'}
                        onChange={handleInputChange}
                        style={styles.radioInput}
                      />
                      <span style={styles.radioLabel}>Available</span>
                    </label>
                    <label style={styles.radioOption}>
                      <input
                        type="radio"
                        name="status"
                        value="Busy"
                        checked={formData.status === 'Busy'}
                        onChange={handleInputChange}
                        style={styles.radioInput}
                      />
                      <span style={styles.radioLabel}>Busy</span>
                    </label>
                    <label style={styles.radioOption}>
                      <input
                        type="radio"
                        name="status"
                        value="On Leave"
                        checked={formData.status === 'On Leave'}
                        onChange={handleInputChange}
                        style={styles.radioInput}
                      />
                      <span style={styles.radioLabel}>On Leave</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Teams Section */}
              <div style={styles.teamsSection}>
                <p style={styles.teamsTitle}>Teams</p>
                <div style={styles.teamsList}>
                  {teams.map((team) => (
                    <label
                      key={team}
                      style={styles.teamItem}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#f3f4f6'}
                      onMouseLeave={(e) => e.currentTarget.style.background = '#f9fafb'}
                    >
                      <input
                        type="checkbox"
                        style={styles.checkbox}
                        checked={selectedTeams.includes(team)}
                        onChange={() => handleTeamToggle(team)}
                      />
                      <span style={styles.teamLabel}>{team}</span>
                    </label>
                  ))}
                </div>
                <p style={styles.teamsHint}>Not required on create to select backing teams</p>
              </div>
            </>
          ) : (
            <div
              style={styles.uploadArea}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#6366f1';
                e.currentTarget.style.background = '#f9fafb';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#d1d5db';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <div style={styles.uploadIcon2}>
                <svg width="24" height="24" fill="none" stroke="#6b7280" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <p style={styles.uploadTitle}>Click to upload or drag and drop</p>
              <p style={styles.uploadSubtitle}>Excel file (.xlsx, .xls) up to 10MB</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <button
            style={styles.cancelButton}
            onClick={handleCancel}
            onMouseEnter={(e) => {
              e.target.style.background = '#f9fafb';
              e.target.style.borderColor = '#6366f1';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'white';
              e.target.style.borderColor = '#d1d5db';
            }}
          >
            Cancel
          </button>
          <button
            style={styles.saveButton}
            onClick={handleSubmit}
            onMouseEnter={(e) => e.target.style.background = '#5558e3'}
            onMouseLeave={(e) => e.target.style.background = '#6366f1'}
          >
            Save Employee
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddEmployee;
