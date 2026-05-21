import React from 'react';

const Square = ({ value, onSquareClick, isWinning, disabled }) => {
  return (
    <button
      className={`
        w-24 h-24 md:w-32 md:h-32 
        text-4xl md:text-5xl font-bold 
        rounded-2xl 
        transition-all duration-200 
        transform hover:scale-105 
        focus:outline-none focus:ring-4 focus:ring-yellow-400/50
        ${isWinning 
          ? 'bg-green-500 text-white shadow-lg shadow-green-500/50' 
          : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
        }
        ${disabled && !isWinning ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        shadow-md
      `}
      onClick={onSquareClick}
      disabled={disabled}
    >
      {value}
    </button>
  );
};

export default Square;