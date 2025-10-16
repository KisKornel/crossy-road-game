import type { Row } from "../types";
import Grass from "./Grass";
import Tree from "./Tree";

type Props = {
  rowIndex: number;
  rowData: Extract<Row, { type: "forest" }>;
};

const Forest = ({ rowData, rowIndex }: Props) => {
  return (
    <Grass rowIndex={rowIndex}>
      {rowData.trees.map((tree, index) => (
        <Tree key={index} tileIndex={tree.tileIndex} height={tree.height} />
      ))}
    </Grass>
  );
};

export default Forest;
