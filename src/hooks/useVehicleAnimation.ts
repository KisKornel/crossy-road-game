import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { maxTileIndex, minTileIndex, tileSize } from "../constans";

const useVehicleAnimation = (
  ref: React.RefObject<THREE.Group | null>,
  direction: boolean,
  speed: number,
) => {
  useFrame((_, delta) => {
    if (!ref.current) return;

    const vehicle = ref.current;

    const beginningOfRow = (minTileIndex - 2) * tileSize;
    const endOfRow = (maxTileIndex + 2) * tileSize;

    if (direction) {
      vehicle.position.x =
        vehicle.position.x > endOfRow
          ? beginningOfRow
          : vehicle.position.x + speed * delta;
    } else {
      vehicle.position.x =
        vehicle.position.x < beginningOfRow
          ? endOfRow
          : vehicle.position.x - speed * delta;
    }
  });
};

export default useVehicleAnimation;
