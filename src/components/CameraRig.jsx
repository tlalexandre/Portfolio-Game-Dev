import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import gsap from "gsap";

const DISTANCE_FROM_FACE = 0.3;

// Camera orbits around cube at ~2.4 units distance
// Slightly inward from 2.5 to see edges of adjacent faces
export const FACE_CAMERA = {
  front: { position: [0, 0, DISTANCE_FROM_FACE], up: [0, 1, 0] },
  right: { position: [DISTANCE_FROM_FACE, 0, 0], up: [0, 1, 0] },
  back: { position: [0, 0, -DISTANCE_FROM_FACE], up: [0, 1, 0] },
  left: { position: [-DISTANCE_FROM_FACE, 0, 0], up: [0, 1, 0] },
  top: { position: [0, DISTANCE_FROM_FACE, 0], up: [0, 0, -1] },
  bottom: { position: [0, -DISTANCE_FROM_FACE, 0], up: [0, 0, 1] },
};

export function CameraRig({ currentFace, onTransitionEnd }) {
  const { camera } = useThree();
  const isFirstRender = useRef(true);

  // Point camera toward the active face
  const lookTargets = {
    front: [0, 0, 1],
    right: [1, 0, 0],
    back: [0, 0, -1],
    left: [-1, 0, 0],
    top: [0, 1, 0],
    bottom: [0, -1, 0],
  };

  useFrame(() => {
    // lookAt uses the current camera.up vector, which is being tweened
    camera.lookAt(0, 0, 0);
  });

  useEffect(() => {
    const target = FACE_CAMERA[currentFace];
    if (!target) return;

    if (isFirstRender.current) {
      camera.position.set(...target.position);
      camera.up.set(...target.up);
      camera.lookAt(0, 0, 0);
      isFirstRender.current = false;
      return;
    }

    const tl = gsap.timeline({ onComplete: () => onTransitionEnd?.() });

    tl.to(
      camera.position,
      {
        x: target.position[0],
        y: target.position[1],
        z: target.position[2],
        duration: 0.8,
        ease: "power2.inOut",
      },
      0,
    );

    tl.to(
      camera.up,
      {
        x: target.up[0],
        y: target.up[1],
        z: target.up[2],
        duration: 1.2,
        ease: "back.inOut",
        onUpdate: () => {
          camera.updateMatrix();
        },
      },
      0,
    );

    return () => tl.kill();
  }, [currentFace]);

  return null;
}
