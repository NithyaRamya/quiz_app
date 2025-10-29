import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f8fafc',
      fontFamily: 'Segoe UI, sans-serif',
      padding: '50px 20px',
      textAlign: 'center',
    },
    card: {
      maxWidth: '400px',
      margin: '0 auto',
      backgroundColor: '#ffffff',
      padding: '30px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    },
    heading: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#1e3a8a',
      marginBottom: '25px',
    },
    linkButton: {
      display: 'block',
      textDecoration: 'none',
      backgroundColor: '#2563eb',
      color: '#ffffff',
      padding: '12px',
      borderRadius: '8px',
      margin: '10px 0',
      fontWeight: '600',
      transition: 'background-color 0.3s ease',
    },
    linkButtonHover: {
      backgroundColor: '#1d4ed8',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Admin Dashboard</h2>
        <Link
          to="/admin/add-course"
          style={styles.linkButton}
          onMouseOver={(e) => (e.target.style.backgroundColor = styles.linkButtonHover.backgroundColor)}
          onMouseOut={(e) => (e.target.style.backgroundColor = styles.linkButton.backgroundColor)}
        >
          Add Course
        </Link>
        <Link
          to="/admin/add-question"
          style={styles.linkButton}
          onMouseOver={(e) => (e.target.style.backgroundColor = styles.linkButtonHover.backgroundColor)}
          onMouseOut={(e) => (e.target.style.backgroundColor = styles.linkButton.backgroundColor)}
        >
          Add Question
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
