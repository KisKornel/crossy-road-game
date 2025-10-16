import useStore from "../stores/game";
import "./Result.css";

const Result = () => {
  const status = useStore((s) => s.status);
  const score = useStore((s) => s.score);
  const reset = useStore((s) => s.reset);

  if (status === "running") return null;

  return (
    <div id="result-container">
      <div id="result">
        <h1>Game Over</h1>
        <p>Your score: {score}</p>
        <button onClick={reset}>Retry</button>
      </div>
    </div>
  );
};

export default Result;
