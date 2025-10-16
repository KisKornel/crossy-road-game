type Props = {
  x: number;
};

const Wheel = ({ x }: Props) => {
  return (
    <mesh position={[x, 0, 6]}>
      <boxGeometry args={[12, 33, 12]} />
      <meshLambertMaterial color={"#333333"} flatShading />
    </mesh>
  );
};

export default Wheel;
