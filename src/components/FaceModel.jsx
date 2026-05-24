import { useRef, useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";

/**
 * Normalises a cloned scene so its longest axis fits within `targetSize`
 * world units, then re-centres it on the local origin.
 */
function normalizeAndCenter(scene, targetSize = 0.14) {
  const box = new THREE.Box3().setFromObject(scene);
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);
  if (maxDim === 0) return;

  const s = targetSize / maxDim;
  scene.scale.setScalar(s);

  // Re-centre after scaling
  box.setFromObject(scene);
  const center = box.getCenter(new THREE.Vector3());
  scene.position.sub(center);
}

/**
 * FaceModel — places a GLB model in the 3D scene, visible only when
 * `currentFace === targetFace`. Pops in with a spring animation and
 * gently floats + rotates in Y when active.
 *
 * @param {string}   modelPath   - Path relative to /public, e.g. "/3DModels/foo.glb"
 * @param {string}   currentFace - Active face from navigation state
 * @param {string}   targetFace  - The face this model belongs to
 * @param {number[]} position    - [x, y, z] world position inside the cube
 * @param {number}   targetSize  - Longest axis in world units after normalisation (default 0.14)
 */
export function FaceModel({
  modelPath,
  currentFace,
  targetFace,
  position = [0, 0, 0],
  targetSize = 0.14,
}) {
  const groupRef = useRef();
  const { scene } = useGLTF(modelPath);

  // Clone + normalise once so the original scene graph is untouched
  const model = useMemo(() => {
    const clone = scene.clone(true);
    normalizeAndCenter(clone, targetSize);
    return clone;
  }, [scene, targetSize]);

  const isActive = currentFace === targetFace;
  const [baseX, baseY, baseZ] = position;

  // Pop-in / pop-out via GSAP scale tween
  useEffect(() => {
    if (!groupRef.current) return;
    const s = isActive ? 1 : 0;
    gsap.to(groupRef.current.scale, {
      x: s,
      y: s,
      z: s,
      duration: 0.55,
      ease: isActive ? "back.out(1.7)" : "power2.in",
    });
  }, [isActive]);

  // Continuous float + slow Y rotation (only meaningful when visible)
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += 0.004;
    groupRef.current.position.y =
      baseY + Math.sin(clock.elapsedTime * 0.7) * 0.012;
  });

  return (
    <group ref={groupRef} position={[baseX, baseY, baseZ]} scale={0}>
      <primitive object={model} />
    </group>
  );
}

// Preload all known face models so they're ready before the user navigates
useGLTF.preload("/3DModels/DimensionalCube.glb");
useGLTF.preload("/3DModels/Railing.glb");
