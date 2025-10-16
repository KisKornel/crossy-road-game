import { tileSize } from "../constans";

type Props = {
  tileIndex: number;
  height: number;
};

const Tree = ({ height, tileIndex }: Props) => {
  return (
    <group position-x={tileIndex * tileSize}>
      <mesh position-z={height / 2 + 20} castShadow receiveShadow>
        <boxGeometry args={[30, 30, height]} />
        <meshLambertMaterial color={"#7AA21D"} flatShading />
      </mesh>
      <mesh position-z={10} castShadow receiveShadow>
        <boxGeometry args={[15, 15, 20]} />
        <meshLambertMaterial color={"#4D2926"} flatShading />
      </mesh>
    </group>
  );
};

export default Tree;
