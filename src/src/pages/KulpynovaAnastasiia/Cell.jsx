function Cell({ value, isRevealed, onClick }) {
  return (
    <button
      className={`cell ${isRevealed ? 'revealed' : ''}`}
      onClick={onClick}
      disabled={isRevealed}
    >
      {isRevealed ? value : ''}
    </button>
  );
}

export default Cell;
