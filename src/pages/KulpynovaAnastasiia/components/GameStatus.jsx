
function GameStatus({ gameOver, won }) {
  return (
    <h2>
      {!gameOver && 'Minesweeper'}
      {gameOver && won && 'You won!'}
      {gameOver && !won && 'Game over!'}
    </h2>
  );
}

export default GameStatus;
