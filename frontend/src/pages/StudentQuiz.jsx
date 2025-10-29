import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const StudentQuiz = () => {
  const { courseId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0); // in seconds
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizData = async () => {
      try {
        const qRes = await axios.get(`http://localhost:8000/api/questions/?course=${courseId}`);
        setQuestions(qRes.data);

        if (qRes.data.length > 0) {
          const cRes = await axios.get(`http://localhost:8000/api/courses/${courseId}/`);
          const time = (cRes.data.time_limit || 5) * 60; // default 5 minutes
          setTimeLeft(time);
        }
      } catch (err) {
        console.error("Error loading quiz", err);
      }
    };
    fetchQuizData();
  }, [courseId]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && questions.length > 0) {
      alert("Time's up! Auto-submitting...");
      handleSubmit();
    }
  }, [timeLeft]);

  const handleSubmit = () => {
    let score = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct_answer) {
        score++;
      }
    });

    // Save results to localStorage
    localStorage.setItem('score', score);
    localStorage.setItem('answers', JSON.stringify(answers));
    localStorage.setItem('questions', JSON.stringify(questions));
    localStorage.setItem("courseId", courseId);

    navigate('/result');
  };

  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div style={{ maxWidth: 800, margin: 'auto', padding: 20, fontFamily: 'Segoe UI, sans-serif' }}>
      <h2 style={{ color: '#2563eb' }}>📝 Quiz</h2>

      {timeLeft > 0 && (
        <div style={{ fontSize: 18, color: '#ef4444', marginBottom: 20 }}>
          ⏱ Time Left: {formatTime(timeLeft)}
        </div>
      )}

      {questions.map(q => (
        <div key={q.id} style={{
          marginBottom: 25,
          background: '#fff',
          padding: 15,
          borderRadius: 8,
          boxShadow: '0 2px 10px #ddd'
        }}>
          <strong>{q.text}</strong>
          {["A", "B", "C", "D"].map(opt => (
            q[`option_${opt.toLowerCase()}`] && (
              <label key={opt} style={{ display: 'block', margin: '8px 0' }}>
                <input
                  type="radio"
                  name={q.id}
                  value={opt}
                  checked={answers[q.id] === opt}
                  onChange={() => setAnswers({ ...answers, [q.id]: opt })}
                  style={{ marginRight: 8 }}
                />
                {q[`option_${opt.toLowerCase()}`]}
              </label>
            )
          ))}
        </div>
      ))}

      {questions.length > 0 && (
        <button
          onClick={handleSubmit}
          style={{
            padding: '12px 20px',
            background: '#1d4ed8',
            color: 'white',
            border: 'none',
            borderRadius: 6,
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Submit Quiz
        </button>
      )}
    </div>
  );
};

export default StudentQuiz;
