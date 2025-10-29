import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddQuestion = () => {
  const [courses, setCourses] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState(initialForm());
  const [editingId, setEditingId] = useState(null);
  const [filterCourse, setFilterCourse] = useState('');

  function initialForm() {
    return {
      course: '',
      text: '',
      option_a: '',
      option_b: '',
      option_c: '',
      option_d: '',
      correct_answer: ''
    };
  }

  useEffect(() => {
    axios.get('http://localhost:8000/api/courses/')
      .then(res => setCourses(res.data))
      .catch(err => console.error('Failed to fetch courses:', err));
    fetchQuestions();
  }, [filterCourse]);

  const fetchQuestions = () => {
    const url = filterCourse
      ? `http://localhost:8000/api/questions/?course=${filterCourse}`
      : 'http://localhost:8000/api/questions/';

    axios.get(url)
      .then(res => setQuestions(res.data))
      .catch(err => console.error('Failed to fetch questions:', err));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!form.course || !form.text || !form.correct_answer) {
    alert('Please fill in all required fields.');
    return;
  }

  try {
    const headers = {
      Authorization: `Token ${localStorage.getItem('token')}`
    };

    if (editingId) {
      await axios.put(`http://localhost:8000/api/questions/${editingId}/`, form, { headers });
      alert('Question updated!');
    } else {
      await axios.post('http://localhost:8000/api/questions/', form, { headers });
      alert('Question added!');
    }

    setForm(initialForm());
    setEditingId(null);
    fetchQuestions();

  } catch (err) {
    console.log(err.response?.data);
    alert('Something went wrong. Check data format.');
  }
};

  const handleEdit = (q) => {
    setForm({
      course: q.course,
      text: q.text,
      option_a: q.option_a,
      option_b: q.option_b,
      option_c: q.option_c,
      option_d: q.option_d,
      correct_answer: q.correct_answer
    });
    setEditingId(q.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure to delete this question?')) {
      await axios.delete(`http://localhost:8000/api/questions/${id}/`);
      fetchQuestions();
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      padding: '30px',
      fontFamily: 'Segoe UI, sans-serif',
    },
    formCard: {
      background: '#fff',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      marginBottom: '30px',
      maxWidth: '800px',
      margin: 'auto'
    },
    input: {
      width: '100%',
      padding: '12px',
      marginBottom: '10px',
      border: '1px solid #ccc',
      borderRadius: '6px',
    },
    button: {
      backgroundColor: '#2563eb',
      color: '#fff',
      padding: '12px',
      width: '100%',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: 'bold',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '30px',
    },
    th: {
      textAlign: 'left',
      padding: '10px',
      backgroundColor: '#f1f5f9',
    },
    td: {
      padding: '10px',
      borderBottom: '1px solid #e5e7eb',
    },
    actionBtn: {
      padding: '6px 10px',
      marginRight: '6px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
    },
    editBtn: {
      backgroundColor: '#facc15',
    },
    deleteBtn: {
      backgroundColor: '#ef4444',
      color: '#fff',
    }
  };

  const getCourseName = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    return course ? course.name : 'Unknown';
  };

  return (
    <div style={styles.container}>
      {/* Add / Edit Form */}
      <div style={styles.formCard}>
        <h2 style={{ textAlign: 'center', color: '#1d4ed8', marginBottom: '20px' }}>
          {editingId ? 'Edit Question' : 'Add New Question'}
        </h2>
        <form onSubmit={handleSubmit}>
          <select
            value={form.course}
            onChange={e => setForm({ ...form, course: parseInt(e.target.value) })}
            style={styles.input}
            required
          >
            <option value="">Select Course</option>
            {courses.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <input placeholder="Question" value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} style={styles.input} required />
          <input placeholder="Option A" value={form.option_a} onChange={e => setForm({ ...form, option_a: e.target.value })} style={styles.input} />
          <input placeholder="Option B" value={form.option_b} onChange={e => setForm({ ...form, option_b: e.target.value })} style={styles.input} />
          <input placeholder="Option C" value={form.option_c} onChange={e => setForm({ ...form, option_c: e.target.value })} style={styles.input} />
          <input placeholder="Option D" value={form.option_d} onChange={e => setForm({ ...form, option_d: e.target.value })} style={styles.input} />
          <input placeholder="Correct Answer (A/B/C/D)" value={form.correct_answer}  onChange={e => setForm({ ...form, correct_answer: e.target.value.toUpperCase() })} style={styles.input} required />
          <button type="submit" style={styles.button}>
            {editingId ? 'Update Question' : 'Add Question'}
          </button>
        </form>
      </div>

      {/* Filter by Course */}
      <div style={styles.formCard}>
        <label style={{ marginBottom: 10, display: 'block', fontWeight: 'bold' }}>Filter by Course</label>
        <select
          value={filterCourse}
          onChange={e => setFilterCourse(e.target.value)}
          style={styles.input}
        >
          <option value="">All Courses</option>
          {courses.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        {/* Question List Table */}
        <h3 style={{ marginTop: '20px' }}>All Questions</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Course</th>
              <th style={styles.th}>Question</th>
              <th style={styles.th}>Correct</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {questions.map(q => (
              <tr key={q.id}>
                <td style={styles.td}>{getCourseName(q.course)}</td>
                <td style={styles.td}>{q.text}</td>
                <td style={styles.td}>{q.correct_answer}</td>
                <td style={styles.td}>
                  <button style={{ ...styles.actionBtn, ...styles.editBtn }} onClick={() => handleEdit(q)}>Edit</button>
                  <button style={{ ...styles.actionBtn, ...styles.deleteBtn }} onClick={() => handleDelete(q.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {questions.length === 0 && (
              <tr>
                <td colSpan="4" style={styles.td}>No questions found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AddQuestion;
