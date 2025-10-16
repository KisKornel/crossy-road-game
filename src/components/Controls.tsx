import useEventListener from "../hooks/useEventListener";
import { queueMove } from "../stores/player";
import "./Controls.css";

const Controls = () => {
  useEventListener();

  return (
    <div id="controls">
      <div>
        <button onClick={() => queueMove("forward")}>▲</button>
        <button onClick={() => queueMove("left")}>◄</button>
        <button onClick={() => queueMove("backward")}>▼</button>
        <button onClick={() => queueMove("right")}>►</button>
      </div>
    </div>
  );
};

export default Controls;
