import { maxTileIndex, minTileIndex } from "../constans";
import useStore from "../stores/map";
import type { MoveDirection } from "../types";
import calculateFinalPosition from "./calculateFinalPosition";

const endsUpInValidPosition = (
  currentPosition: { rowIndex: number; tileIndex: number },
  moves: MoveDirection[],
) => {
  const finalPosition = calculateFinalPosition(currentPosition, moves);

  if (
    finalPosition.rowIndex === -1 ||
    finalPosition.tileIndex === minTileIndex - 1 ||
    finalPosition.tileIndex === maxTileIndex + 1
  ) {
    return false;
  }

  const finalRow = useStore.getState().rows[finalPosition.rowIndex - 1];
  if (
    finalRow &&
    finalRow.type === "forest" &&
    finalRow.trees.some((tree) => tree.tileIndex === finalPosition.tileIndex)
  ) {
    return false;
  }

  return true;
};

export default endsUpInValidPosition;
