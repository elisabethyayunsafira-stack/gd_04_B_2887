import React from 'react';
import Card from './Card';

// Pastikan parameter onFlip ada di sini
function GameBoard({ cards, flippedCards, matchedCards, onFlip }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          isFlipped={flippedCards.includes(card.id)}
          isMatched={matchedCards.includes(card.id)}
          onFlip={onFlip} // Meneruskan fungsi ke Card
        />
      ))}
    </div>
  );
}

export default GameBoard;