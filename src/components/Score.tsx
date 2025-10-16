import useStore from "../stores/game";
import "./Score.css";

const Score = () => {
  const score = useStore((s) => s.score);

  return <div id="score">{score}</div>;
};

export default Score;
