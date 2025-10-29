import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import AddCourse from './pages/AddCourse';
import AddQuestion from './pages/AddQuestion';
import StudentQuiz from './pages/StudentQuiz';
import ResultPage from './pages/ResultPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/add-course" element={<AddCourse />} />
      <Route path="/admin/add-question" element={<AddQuestion />} />
      <Route path="/quiz/:courseId" element={<StudentQuiz />} />
      <Route path="/result" element={<ResultPage />} />
    </Routes>
  );
}

export default App;