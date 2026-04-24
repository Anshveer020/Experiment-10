import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthContext from '../context/AuthContext';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  
  const { auth, login, register } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.user) {
      const dashboardPath = auth.user.role === 'student' ? '/student' : '/instructor';
      navigate(dashboardPath);
    }
  }, [auth.user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await login(username, password);
      } else {
        await register(username, password, role);
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'Something went wrong');
    }
  };

  return (
    <div style={styles.container}>
      
      {/* Animated Card */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={styles.card}
      >
        <h2 style={styles.title}>
          {isLogin ? 'Welcome Back 👋' : 'Create Account 🚀'}
        </h2>

        {error && (
          <motion.p
            initial={{ x: -10 }}
            animate={{ x: 0 }}
            style={styles.error}
          >
            {error}
          </motion.p>
        )}

        <form onSubmit={handleSubmit}>
          
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          {!isLogin && (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={styles.input}
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
            </select>
          )}

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            style={styles.button}
          >
            {isLogin ? 'Login' : 'Register'}
          </motion.button>
        </form>

        <p style={styles.switchText}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            style={styles.link}
          >
            {isLogin ? ' Register' : ' Login'}
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;

const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
  },
  card: {
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(12px)',
    padding: '30px',
    borderRadius: '16px',
    width: '320px',
    color: '#fff',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  input: {
    width: '100%',
    padding: '10px',
    marginBottom: '12px',
    borderRadius: '8px',
    border: 'none',
    outline: 'none',
  },
  button: {
    width: '100%',
    padding: '10px',
    borderRadius: '8px',
    border: 'none',
    background: '#fff',
    color: '#764ba2',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  error: {
    color: '#ff6b6b',
    marginBottom: '10px',
    textAlign: 'center',
  },
  switchText: {
    textAlign: 'center',
    marginTop: '15px',
  },
  link: {
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginLeft: '5px',
  },
};