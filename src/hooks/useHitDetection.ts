import * as THREE from "three";
import useGameStore from "../stores/game";
import { useFrame } from "@react-three/fiber";
import { state as player } from "../stores/player";

const useHitDetection = (
  vehicle: React.RefObject<THREE.Group | null>,
  rowIndex: number,
) => {
  const endGame = useGameStore((s) => s.endGame);

  useFrame(() => {
    if (!vehicle.current) return;
    if (!player.ref) return;

    if (
      rowIndex === player.currentRow ||
      rowIndex === player.currentRow + 1 ||
      rowIndex === player.currentRow - 1
    ) {
      const vehicleBoundingBox = new THREE.Box3();
      vehicleBoundingBox.setFromObject(vehicle.current);

      const playerBoundingBox = new THREE.Box3();
      playerBoundingBox.setFromObject(player.ref);

      if (playerBoundingBox.intersectsBox(vehicleBoundingBox)) {
        endGame();
      }
    }
  });
};

export default useHitDetection;
