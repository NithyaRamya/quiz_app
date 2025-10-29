import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get('/api/courses/')
      .then((res) => setCourses(res.data))
      .catch((err) => console.error('Failed to fetch courses:', err));
  }, []);

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f0f4f8',
      fontFamily: 'Segoe UI, sans-serif',
      padding: '40px 20px',
      textAlign: 'center',
    },
    header: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#1d4ed8',
      marginBottom: '30px',
    },
    button: {
      display: 'inline-block',
      padding: '12px 24px',
      margin: '10px',
      fontSize: '16px',
      fontWeight: '600',
      color: '#fff',
      backgroundColor: '#1d4ed8',
      border: 'none',
      borderRadius: '8px',
      textDecoration: 'none',
      cursor: 'pointer',
    },
    cardContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '16px',
      marginTop: '30px',
    },
    courseCard: {
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
      padding: '20px',
      minWidth: '200px',
      maxWidth: '240px',
      textAlign: 'center',
    },
    courseTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '10px',
    },
    startLink: {
      backgroundColor: '#10b981',
      color: 'white',
      padding: '10px 16px',
      borderRadius: '6px',
      textDecoration: 'none',
      display: 'inline-block',
      fontWeight: '600',
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Online Quiz Application</h1>

      <Link to="/admin" style={styles.button}>Admin Login</Link>

      <div style={styles.cardContainer}>
        {courses.length === 0 ? (
          <p>Loading courses...</p>
        ) : (
          courses.map((course) => (
            <div key={course.id} style={styles.courseCard}>
              <div style={styles.courseTitle}>{course.name}</div>
              <Link to={`/quiz/${course.id}`} style={styles.startLink}>
                Start Quiz
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
