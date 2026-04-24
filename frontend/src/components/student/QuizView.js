import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../utils/api';

const QuizView = ({ onQuizFinish }) => {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [nextQuestionBuffer, setNextQuestionBuffer] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quizOver, setQuizOver] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const startQuiz = async () => {
      try {
        setLoading(true);
        const res = await api.get('/quiz/start');
        if (res.data.quizOver) {
          setQuizOver(true);
        } else {
          setCurrentQuestion(res.data.question);
        }
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to start quiz');
      } finally {
        setLoading(false);
      }
    };
    startQuiz();
  }, []);

  const handleSubmit = async () => {
    if (selectedAnswer === null) return;

    try {
      const res = await api.post('/quiz/submit', {
        questionId: currentQuestion._id,
        answerIndex: selectedAnswer,
      });

      const { isCorrect, explanation, correctAnswerIndex, nextQuestion, quizOver } = res.data;

      setFeedback({ isCorrect, explanation, correctAnswerIndex });

      if (quizOver) {
        setQuizOver(true);
        setCurrentQuestion(null);
      } else {
        setNextQuestionBuffer(nextQuestion);
      }

    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to submit answer');
    }
  };

  const handleNextQuestion = () => {
    setCurrentQuestion(nextQuestionBuffer);
    setNextQuestionBuffer(null);
    setSelectedAnswer(null);
    setFeedback(null);
  };

  if (loading) {
    return (
      <div style={styles.center}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          🔄 Loading Quiz...
        </motion.div>
      </div>
    );
  }

  if (quizOver) {
    return (
      <div style={styles.center}>
        <h2>🎉 Quiz Complete!</h2>
        <button style={styles.button} onClick={onQuizFinish}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const isLocked = !!feedback;

  return (
    <div style={styles.container}>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion._id}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -80 }}
          transition={{ duration: 0.3 }}
          style={styles.card}
        >
          <p style={styles.topic}>
            {currentQuestion.topic.name} • {currentQuestion.difficulty}
          </p>

          <h3 style={styles.question}>{currentQuestion.text}</h3>

          {currentQuestion.options.map((option, index) => {
            let bg = '#fff';

            if (isLocked) {
              if (index === feedback.correctAnswerIndex) bg = '#4caf50';
              else if (index === selectedAnswer && !feedback.isCorrect) bg = '#f44336';
            } else if (selectedAnswer === index) {
              bg = '#ddd';
            }

            return (
              <motion.div
                key={index}
                whileHover={!isLocked ? { scale: 1.03 } : {}}
                onClick={() => !isLocked && setSelectedAnswer(index)}
                style={{ ...styles.option, background: bg }}
              >
                {option}
              </motion.div>
            );
          })}

          <div style={{ marginTop: '1rem' }}>
            {!isLocked ? (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                style={styles.button}
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
              >
                Submit
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.1 }}
                style={styles.button}
                onClick={handleNextQuestion}
              >
                Next Question →
              </motion.button>
            )}
          </div>

          {feedback && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                marginTop: '1rem',
                padding: '10px',
                borderRadius: '8px',
                background: feedback.isCorrect ? '#4caf50' : '#f44336',
                color: '#fff'
              }}
            >
              <strong>{feedback.isCorrect ? 'Correct!' : 'Incorrect'}</strong>
              <p>{feedback.explanation}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default QuizView;

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
  },
  card: {
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    padding: '2rem',
    borderRadius: '16px',
    width: '400px',
    color: '#fff',
  },
  question: {
    marginBottom: '1rem',
  },
  option: {
    padding: '10px',
    borderRadius: '8px',
    marginBottom: '10px',
    cursor: 'pointer',
    color: '#000',
  },
  button: {
    padding: '10px 20px',
    borderRadius: '8px',
    border: 'none',
    background: '#fff',
    color: '#764ba2',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  topic: {
    fontSize: '0.8rem',
    opacity: 0.8,
  },
  center: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#fff',
  }
};