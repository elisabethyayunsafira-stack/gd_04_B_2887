import React from 'react';
import { FaQuestion } from 'react-icons/fa';

// Ambil onFlip dari props
function Card({ card, isFlipped, isMatched, onFlip }) {

  const handleClick = () => {
    // Jika kartu belum terbuka & belum cocok, jalankan fungsi flip
    if (!isFlipped && !isMatched) {
      onFlip(card.id);
    }
  };

  const isOpen = isFlipped || isMatched;
  const IconComponent = card.icon;

  return (
    <div 
      onClick={handleClick} 
      className={`w-20 h-28 flex items-center justify-center text-3xl rounded-xl cursor-pointer select-none transition-all duration-300 transform 
        ${isOpen ? "bg-white shadow-md scale-100" : "bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg hover:scale-105"}
        ${isFlipped ? "animate-bounce-once" : ""} 
        ${isMatched ? "opacity-70 ring-4 ring-green-400" : ""}`}
    >
      {isOpen ? (
        <IconComponent style={{ color: card.color }} />
      ) : (
        <FaQuestion className="text-white/60 text-xl" />
      )}
    </div>
  );
}

export default Card;