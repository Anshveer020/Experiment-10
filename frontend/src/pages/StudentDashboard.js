import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuizView from '../components/student/QuizView';
import StudentProgressChart from '../components/student/StudentProgressChart';
import api from '../utils/api';

const StudentDashboard = () => {
  const [quizStarted, setQuizStarted] = useState(false);
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProgress = async () => {
    try {
      setLoading(true);
      const res = await api.get('/analytics/student-progress');
      setProgressData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  const handleQuizFinish = () => {
    setQuizStarted(false);
    fetchProgress();
  };

  return (
    <div style={styles.container}>
      
      <AnimatePresence mode="wait">
        
        {quizStarted ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4 }}
          >
            <QuizView onQuizFinish={handleQuizFinish} />
          </motion.div>
        ) : (
          
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            
            <h1 style={styles.title}>📊 Student Dashboard</h1>

            {/* Start Quiz Card */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={styles.card}
            >
              <h2>Ready to Learn?</h2>
              <p>Start a new quiz and improve your skills 🚀</p>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={styles.button}
                onClick={() => setQuizStarted(true)}
              >
                Start Quiz
              </motion.button>
            </motion.div>

            {/* Progress Section */}
            <motion.div
              style={styles.card}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h2>Your Progress 📈</h2>

              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  style={{ textAlign: 'center', fontSize: '2rem' }}
                >
                  🔄
                </motion.div>
              ) : (
                <StudentProgressChart data={progressData} />
              )}
            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
};

export default StudentDashboard;

const styles = {
  container: {
    minHeight: '100vh',
    padding: '2rem',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
  },
  title: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  card: {
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    padding: '2rem',
    borderRadius: '16px',
    marginBottom: '2rem',
    boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
  },
  button: {
    marginTop: '1rem',
    padding: '10px 20px',
    borderRadius: '8px',
    border: 'none',
    background: '#fff',
    color: '#764ba2',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};