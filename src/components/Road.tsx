import { tileSize, tilesPerRow } from "../constans";

type Props = {
  rowIndex: number;
  children?: React.ReactNode;
};

const Road = ({ children, rowIndex }: Props) => {
  return (
    <group position-y={rowIndex * tileSize}>
      <mesh receiveShadow>
        <planeGeometry args={[tilesPerRow * tileSize, tileSize]} />
        <meshLambertMaterial color={"#454A59"} flatShading />
      </mesh>
      {children}
    </group>
  );
};

export default Road;
