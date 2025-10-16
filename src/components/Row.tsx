import type { Row as RowType } from "../types";
import CarLane from "./CarLane";
import Forest from "./Forest";
import TruckLane from "./TruckLane";

type Props = {
  rowIndex: number;
  rowData: RowType;
};

const Row = ({ rowData, rowIndex }: Props) => {
  switch (rowData.type) {
    case "forest": {
      return <Forest rowIndex={rowIndex} rowData={rowData} />;
    }
    case "car": {
      return <CarLane rowIndex={rowIndex} rowData={rowData} />;
    }
    case "truck": {
      return <TruckLane rowIndex={rowIndex} rowData={rowData} />;
    }
  }
};

export default Row;
