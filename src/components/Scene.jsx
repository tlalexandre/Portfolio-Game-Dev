import { Canvas } from "@react-three/fiber";
import { useNavigation } from "../hooks/useNavigation";
import { useSwipe } from "../hooks/useSwipe";
import { Cube } from "./Cube";
import { CameraRig } from "./CameraRig";
import { ResponsiveCamera } from "./ResponsiveCamera";
import { FaceModel } from "./FaceModel";
import { FacePlane } from "./FacePlane";
import { NavigationUI } from "./NavigationUI";
import { useCallback, useState, useEffect } from "react";
import echoesImg0 from "../assets/Echoes_Of_Home/echoes-of-home.png";
import echoesImg1 from "../assets/Echoes_Of_Home/Screenshot 2026-04-04 162347.png";
import echoesImg2 from "../assets/Echoes_Of_Home/Screenshot 2025-12-29 115746.png";
import echoesImg3 from "../assets/Echoes_Of_Home/Screenshot 2025-11-24 122451.png";
import echoesImg4 from "../assets/Echoes_Of_Home/Screenshot 2025-12-27 112249.png";
import echoesImg5 from "../assets/Echoes_Of_Home/Screenshot 2026-04-17 154559.png";

const ECHOES_IMAGES = [
  echoesImg0,
  echoesImg1,
  echoesImg2,
  echoesImg3,
  echoesImg4,
  echoesImg5,
];

export default function Scene() {
  const navigation = useNavigation();
  const { navigate, isTransitioning, currentFace, unlock } = navigation;

  const [echoesSection, setEchoesSection] = useState(0);
  useEffect(() => {
    const handler = (e) => setEchoesSection(e.detail);
    window.addEventListener("echoes:section", handler);
    return () => window.removeEventListener("echoes:section", handler);
  }, []);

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
        camera={{ fov: 70, near: 0.01 }}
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

        {/*
          Echoes of Home model — floats inside the cube between camera and the
          left wall (X-) where the HTML panel lives.
          Camera when on "right" face: [0.3, 0, 0] → looking in -X direction.
          Model at [-0.1, 0, 0] = 0.4 units in front of camera, 0.4 units
          before the face wall. Adjust position/targetSize to taste.
        */}
        {/*
          Echoes of Home screenshot — left face (X+), camera at [-0.3,0,0] looking +X.
          Plane sits just inside the left wall (X = 0.499), top half of face.
          Rotation [0, -π/2, 0] makes it face -X toward the camera.
        */}
        <FacePlane
          imageUrls={ECHOES_IMAGES}
          activeIndex={echoesSection}
          position={[0.499, 0, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          width={1}
          height={1}
        />

        {/* Top-right corner — looking in +X, screen-right is +Z */}
        <FaceModel
          modelPath="/3DModels/DimensionalCube.glb"
          currentFace={currentFace}
          targetFace="left"
          position={[0.4, 0.3, 0.3]}
          targetSize={0.15}
        />

        {/* Top-left corner — looking in +X, screen-left is -Z */}
        <FaceModel
          modelPath="/3DModels/Railing.glb"
          currentFace={currentFace}
          targetFace="left"
          position={[0.4, 0.3, -0.3]}
          targetSize={0.22}
        />

        <CameraRig currentFace={currentFace} onTransitionEnd={unlock} />
        <ResponsiveCamera />
      </Canvas>
      <NavigationUI navigation={navigation} />
    </div>
  );
}
