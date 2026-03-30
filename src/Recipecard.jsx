import React from 'react';
import { motion } from 'framer-motion';

const RecipeCard = () => {
  return (
    <motion.div
      // 1. Entry Animation
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, type: "spring" }}
      
      // 2. Gesture Interactions
      whileHover={{ 
        scale: 1.05, 
        boxShadow: "0px 10px 30px rgba(0,0,0,0.15)" 
      }}
      whileTap={{ scale: 0.95 }}
      
      style={cardStyle}
    >
      <span style={{ fontSize: '3rem' }}>🍕</span>
      <h2 style={{ color: '#2d3436', margin: '10px 0' }}>Sourdough Pizza</h2>
      <p style={{ color: '#636e72', fontSize: '0.9rem' }}>
        Interactive component built with Framer Motion physics.
      </p>
    </motion.div>
  );
};

// Clean styling object
const cardStyle = {
  width: '280px',
  padding: '30px',
  background: 'white',
  borderRadius: '24px',
  textAlign: 'center',
  cursor: 'pointer',
  border: '1px solid #eaeaea',
  fontFamily: 'sans-serif'
};

export default RecipeCard;