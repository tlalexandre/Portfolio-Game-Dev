import * as THREE from "three";
import { useMemo } from "react";
import { Html } from "@react-three/drei";
import HeroFace from "./faces/HeroFace";
import EchoesOfHomeFace from "./faces/EchoesOfHomeFace";
import ChromaFace from "./faces/ChromaFace";
import OtherProjectsFace from "./faces/OtherProjectsFace";
import AboutContactFace from "./faces/AboutContactFace";
import ReservedFace from "./faces/ReservedFace";

const HTML_SCALE = 0.08;
const PANEL_PX = 500;

const FACE_CONFIG = {
  front: {
    position: [0, 0, -0.501],
    rotation: [0, 0, 0],
    Component: HeroFace,
  },
  right: {
    position: [-0.501, 0, 0],
    rotation: [0, Math.PI / 2, 0],
    Component: EchoesOfHomeFace,
  },
  back: {
    position: [0, 0, 0.501],
    rotation: [0, Math.PI, 0],
    Component: ChromaFace,
  },
  left: {
    position: [0.501, 0, 0],
    rotation: [0, -Math.PI / 2, 0],
    Component: OtherProjectsFace,
  },
  top: {
    position: [0, -0.501, 0],
    rotation: [-Math.PI / 2, 0, 0],
    Component: AboutContactFace,
  },
  bottom: {
    position: [0, 0.501, 0],
    rotation: [-Math.PI / 2, Math.PI, 0],
    Component: ReservedFace,
  },
};

const PLANE_CONFIG = [
  { position: [0, 0, 0.501], rotation: [0, Math.PI, 0] },
  { position: [0.501, 0, 0], rotation: [0, -Math.PI / 2, 0] },
  { position: [0, 0, -0.501], rotation: [0, 0, 0] },
  { position: [-0.501, 0, 0], rotation: [0, Math.PI / 2, 0] },
  { position: [0, 0.501, 0], rotation: [-Math.PI / 2, Math.PI, 0] },
  { position: [0, -0.501, 0], rotation: [Math.PI / 2, 0, 0] },
];

export function Cube({ currentFace }) {
  const edgesGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
    [],
  );

  return (
    <group>
      {/* Wireframe outline */}
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial color="#ffffff" opacity={0.15} transparent />
      </lineSegments>

      {/* 6 planes facing inward — provide 3D depth */}
      {PLANE_CONFIG.map((planePos, i) => (
        <mesh
          key={`plane-${i}`}
          position={planePos.position}
          rotation={planePos.rotation}
        >
          <planeGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#0f0f18"
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>
      ))}

      {/* All face HTML panels visible at all times */}
      {Object.entries(FACE_CONFIG).map(([faceId, { position, rotation, Component }]) => {
        const isActive = currentFace === faceId;
        return (
          <Html
            key={faceId}
            transform
            position={position}
            rotation={rotation}
            scale={HTML_SCALE}
            style={{ pointerEvents: "none" }}
            zIndexRange={isActive ? [10, 10] : [0, 0]}
          >
            <div
              style={{
                width: `${PANEL_PX}px`,
                height: `${PANEL_PX}px`,
                overflow: "hidden",
                // Only the active face captures pointer events;
                // inactive faces are visible but never block nav buttons.
                pointerEvents: isActive ? "auto" : "none",
              }}
            >
              <Component isActive={isActive} />
            </div>
          </Html>
        );
      })}
    </group>
  );
}
