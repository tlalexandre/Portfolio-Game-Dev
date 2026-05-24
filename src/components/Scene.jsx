import { Canvas } from "@react-three/fiber";
import { useNavigation } from "../hooks/useNavigation";
import { useSwipe } from "../hooks/useSwipe";
import { Cube } from "./Cube";
import { CameraRig } from "./CameraRig";
import { NavigationUI } from "./NavigationUI";
import { useCallback } from "react";

export default function Scene() {
  const navigation = useNavigation();
  const { navigate, isTransitioning, currentFace, unlock } = navigation;

  const handleSwipe = useCallback(
    (dir) => {
      if (!isTransitioning) navigate(dir);
    },
    [navigate, isTransitioning],
  );
  useSwipe(handleSwipe);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <Canvas
        camera={{ fov: 90 }}
        gl={{ antialias: true }}
        style={{ pointerEvents: "none" }}
      >
        {/* Per-face colored lights for debugging transitions */}
        <ambientLight intensity={0.2} />

        {/* Front (Z+) — white */}
        <pointLight
          position={[0, 0, 1]}
          intensity={1.5}
          color="#ffffff"
          distance={3}
        />

        {/* Right (X+) — red */}
        <pointLight
          position={[1, 0, 0]}
          intensity={1.5}
          color="#ff6b6b"
          distance={3}
        />

        {/* Back (Z-) — purple */}
        <pointLight
          position={[0, 0, -1]}
          intensity={1.5}
          color="#b366ff"
          distance={3}
        />

        {/* Left (X-) — green */}
        <pointLight
          position={[-1, 0, 0]}
          intensity={1.5}
          color="#51cf66"
          distance={3}
        />

        {/* Top (Y+) — yellow */}
        <pointLight
          position={[0, 1, 0]}
          intensity={1.5}
          color="#ffd43b"
          distance={3}
        />

        {/* Bottom (Y-) — cyan */}
        <pointLight
          position={[0, -1, 0]}
          intensity={1.5}
          color="#74c0fc"
          distance={3}
        />
        <Cube currentFace={currentFace} />
        <CameraRig currentFace={currentFace} onTransitionEnd={unlock} />
      </Canvas>
      <NavigationUI navigation={navigation} />
    </div>
  );
}
