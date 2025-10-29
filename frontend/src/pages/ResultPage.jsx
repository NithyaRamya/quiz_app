import React, { useEffect, useState } from 'react';

const ResultPage = () => {
  const score = localStorage.getItem('score');
  const [showAnswers, setShowAnswers] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

   useEffect(() => {
   const saved = localStorage.getItem('questions');
   const savedAnswers = localStorage.getItem('answers');
   if (saved) setQuestions(JSON.parse(saved));
    if (savedAnswers) setAnswers(JSON.parse(savedAnswers));
   }, []);

useEffect(() => {
  const savedCourseId = localStorage.getItem('courseId');
  const savedScore = localStorage.getItem('score');
  const token = localStorage.getItem('token');

  if (savedCourseId && savedScore) {
    fetch("http://127.0.0.1:8000/api/results/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": token ? `Token ${token}` : ""
      },
      body: JSON.stringify({
        course: parseInt(savedCourseId),
        score: parseInt(savedScore)
      })
    })
      .then(res => res.json())
      .then(data => {
        console.log("✅ Result saved in DB:", data);
      })
      .catch(err => console.error("❌ Save error:", err));
  }
}, []);

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f3f4f6',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: 'Segoe UI, sans-serif',
      padding: '20px',
    },
    card: {
      backgroundColor: '#ffffff',
      padding: '40px 30px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      textAlign: 'center',
      maxWidth: '500px',
      width: '100%',
      marginBottom: '20px',
    },
    heading: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#10b981',
      marginBottom: '20px',
    },
    score: {
      fontSize: '48px',
      fontWeight: 'bold',
      color: '#1e40af',
      marginBottom: '20px',
    },
    message: {
      fontSize: '18px',
      color: '#4b5563',
    },
    button: {
      marginTop: '20px',
      padding: '12px 24px',
      backgroundColor: '#2563eb',
      color: '#fff',
      fontSize: '16px',
      fontWeight: '600',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      textDecoration: 'none',
    },
    answerBox: {
      width: '100%',
      maxWidth: '800px',
      background: '#fff',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      marginBottom: '30px',
    },
    question: {
      marginBottom: '16px',
      fontWeight: '600',
      color: '#111827',
    },
    option: {
      marginBottom: '6px',
      padding: '6px 10px',
      borderRadius: '6px',
    },
    correct: {
      backgroundColor: '#d1fae5',
      color: '#065f46',
    },
    wrong: {
      backgroundColor: '#fee2e2',
      color: '#991b1b',
    },
    normal: {
      backgroundColor: '#f3f4f6',
      color: '#374151',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Your Score</h2>
        <div style={styles.score}>{score}</div>
        <p style={styles.message}>Thanks for attending the quiz!</p>
        <button style={styles.button} onClick={() => setShowAnswers(!showAnswers)}>
          {showAnswers ? 'Hide Answers' : 'View Answers'}
        </button>
        <a href="/" style={{ ...styles.button, marginTop: '10px' }}>Go to Home</a>
      </div>

      {showAnswers && (
        <div style={styles.answerBox}>
          <h3 style={{ marginBottom: '16px' }}>📋 Your Answers</h3>
          {questions.map((q, idx) => {
            const userAnswer = answers[q.id];
            return (
              <div key={q.id} style={{ marginBottom: '20px' }}>
                <div style={styles.question}>{idx + 1}. {q.text}</div>
                {['a', 'b', 'c', 'd'].map(opt => {
                  const letter = opt.toUpperCase();
                  const optText = q[`option_${opt}`];
                  const isCorrect = q.correct_answer === letter;
                  const isSelected = userAnswer === letter;
                  let style = styles.normal;

                  if (isCorrect) style = styles.correct;
                  if (isSelected && !isCorrect) style = styles.wrong;

                  return optText ? (
                    <div key={letter} style={{ ...styles.option, ...style }}>
                      {letter}. {optText}
                      {isSelected && ' (Your Answer)'}
                      {isCorrect && ' ✅'}
                    </div>
                  ) : null;
                })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ResultPage;
