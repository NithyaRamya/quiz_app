import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddCourse = () => {
  const [name, setName] = useState('');
  const [timeLimit, setTimeLimit] = useState('');
  const [courses, setCourses] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
  const res = await axios.get("http://127.0.0.1:8000/api/courses/");
  setCourses(res.data);
};

  const resetForm = () => {
    setName('');
    setTimeLimit('');
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!name || !timeLimit) return alert("Fill all fields");

  try {
    if (!localStorage.getItem("token")) {
      alert("Please login because token missing");
      return;
    }

    const headers = {
      Authorization: `Token ${localStorage.getItem("token")}`,
    };

    const data = {
      name,
      time_limit: parseInt(timeLimit),
    };

    if (editingId) {
      await axios.put(`http://127.0.0.1:8000/api/courses/${editingId}/`, data, { headers });
      alert("Updated!");
    } else {
      await axios.post(`http://127.0.0.1:8000/api/courses/`, data, { headers });
      alert("Added!");
    }

    resetForm();
    fetchCourses();
  } catch (err) {
    console.log(err.response);
    alert("Failed to save!");
  }
};


  const handleEdit = (course) => {
    setEditingId(course.id);
    setName(course.name);
    setTimeLimit(course.time_limit);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
   await axios.delete(
  `http://127.0.0.1:8000/api/courses/${id}/`,
  { headers: { Authorization: `Token ${localStorage.getItem('token')}` } }
);
      fetchCourses();
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f2f4f7',
      padding: '30px',
      fontFamily: 'Segoe UI, sans-serif',
    },
    card: {
      backgroundColor: 'white',
      maxWidth: '600px',
      margin: '20px auto',
      padding: '25px 30px',
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    },
    heading: {
      textAlign: 'center',
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#1d4ed8',
      marginBottom: '20px',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
    },
    input: {
      padding: '12px',
      fontSize: '16px',
      borderRadius: '6px',
      border: '1px solid #ccc',
    },
    button: {
      backgroundColor: '#007bff',
      color: 'white',
      padding: '12px',
      fontSize: '16px',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: 'bold',
    },
    listHeading: {
      fontSize: '20px',
      fontWeight: '600',
      marginBottom: '12px',
      color: '#333',
    },
    list: {
      listStyleType: 'none',
      padding: '0',
      fontSize: '16px',
    },
    listItem: {
      padding: '10px 0',
      borderBottom: '1px solid #eee',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    nameText: {
      flexGrow: 1,
    },
    actionButtons: {
      display: 'flex',
      gap: '10px',
    },
    editBtn: {
      padding: '6px 12px',
      backgroundColor: '#facc15',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: 'bold',
    },
    deleteBtn: {
      padding: '6px 12px',
      backgroundColor: '#ef4444',
      color: '#fff',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: 'bold',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>{editingId ? 'Edit Course' : 'Add New Course'}</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Course Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
          <input
            type="number"
            placeholder="Time Limit (minutes)"
            value={timeLimit}
            onChange={(e) => setTimeLimit(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            {editingId ? 'Update Course' : 'Add Course'}
          </button>
        </form>
      </div>

      <div style={styles.card}>
        <h3 style={styles.listHeading}>Available Courses</h3>
        <ul style={styles.list}>
          {courses.map(course => (
            <li key={course.id} style={styles.listItem}>
              <span style={styles.nameText}>
                <strong>{course.name}</strong> — {course.time_limit} min
              </span>
              <div style={styles.actionButtons}>
                <button style={styles.editBtn} onClick={() => handleEdit(course)}>Edit</button>
                <button style={styles.deleteBtn} onClick={() => handleDelete(course.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AddCourse;
