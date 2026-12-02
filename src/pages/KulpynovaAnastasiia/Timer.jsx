function Timer({ seconds }) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <p>
      Time: {minutes}:{String(remainingSeconds).padStart(2, '0')}
    </p>
  );
}

export default Timer;
