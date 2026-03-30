import React from 'react';
import RecipeCard from './components/RecipeCard';
import { motion } from 'framer-motion';

function App() {
  return (
    <div style={containerStyle}>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ textAlign: 'center', marginBottom: '40px' }}
      >
        <h1 style={{ color: '#1a1a1a', fontSize: '2rem' }}>
          Beginner’s Toolkit: GenAI + Framer Motion
        </h1>
        <p style={{ color: '#666' }}>Moringa School Capstone Project</p>
      </motion.header>

      <RecipeCard />

      <footer style={footerStyle}>
        Built by Sasha • 2026
      </footer>
    </div>
  );
}

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  backgroundColor: '#f8f9fa'
};

const footerStyle = {
  marginTop: '50px',
  color: '#adb5bd',
  fontSize: '0.8rem',
  letterSpacing: '1px'
};

export default App;