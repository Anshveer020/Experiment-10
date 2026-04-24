import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthContext from '../../context/AuthContext';

const Navbar = () => {
  const { auth, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={styles.navbar}
    >
      
      {/* Logo */}
      <motion.div whileHover={{ scale: 1.1 }}>
        <Link to="/" style={styles.logo}>
          AdaptiveLearn 🚀
        </Link>
      </motion.div>

      {/* Right side */}
      <div style={styles.right}>
        {auth.user ? (
          <>
            <span style={styles.user}>
              Hi, {auth.user?.username} ({auth.user?.role})
            </span>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={styles.logoutBtn}
              onClick={onLogout}
            >
              Logout
            </motion.button>
          </>
        ) : (
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link to="/login" style={styles.loginLink}>
              Login / Register
            </Link>
          </motion.div>
        )}
      </div>

    </motion.nav>
  );
};

export default Navbar;

const styles = {
  navbar: {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    background: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    color: '#fff',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textDecoration: 'none',
    color: '#fff',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  user: {
    fontSize: '0.9rem',
  },
  logoutBtn: {
    padding: '6px 12px',
    borderRadius: '6px',
    border: 'none',
    background: '#ff4d4d',
    color: '#fff',
    cursor: 'pointer',
  },
  loginLink: {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
};