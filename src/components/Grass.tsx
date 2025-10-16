import { tileSize, tilesPerRow } from "../constans";

type Props = {
  rowIndex: number;
  children?: React.ReactNode;
};

const Grass = ({ rowIndex, children }: Props) => {
  return (
    <group position-y={rowIndex * tileSize}>
      <mesh receiveShadow>
        <boxGeometry args={[tilesPerRow * tileSize, tileSize, 3]} />
        <meshLambertMaterial color={"#BAF455"} flatShading />
      </mesh>
      {children}
    </group>
  );
};

export default Grass;
