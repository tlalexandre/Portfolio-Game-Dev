import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";

const DISTANCE_FROM_FACE = 0.3;

export const FACE_CAMERA = {
  front:  { position: [0, 0,  DISTANCE_FROM_FACE], up: [0, 1, 0]  },
  right:  { position: [ DISTANCE_FROM_FACE, 0, 0], up: [0, 1, 0]  },
  back:   { position: [0, 0, -DISTANCE_FROM_FACE], up: [0, 1, 0]  },
  left:   { position: [-DISTANCE_FROM_FACE, 0, 0], up: [0, 1, 0]  },
  top:    { position: [0,  DISTANCE_FROM_FACE, 0], up: [0, 0, -1] },
  bottom: { position: [0, -DISTANCE_FROM_FACE, 0], up: [0, 0,  1] },
};

function buildLookAtQuaternion(posArr, upArr) {
  const m = new THREE.Matrix4().lookAt(
    new THREE.Vector3(...posArr),
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(...upArr),
  );
  return new THREE.Quaternion().setFromRotationMatrix(m);
}

// Reusable vector — avoids per-frame allocation
const _fwd = new THREE.Vector3();

export function CameraRig({ currentFace, onTransitionEnd }) {
  const { camera } = useThree();
  const isFirstRender = useRef(true);
  const progress = useRef({ t: 0 });
  const fromQ = useRef(new THREE.Quaternion());
  const toQ = useRef(new THREE.Quaternion());
  const tweenRef = useRef(null);
  const isAnimating = useRef(false);

  useFrame(() => {
    if (!isAnimating.current) return;

    // Slerp the full orientation in one operation — no degenerate up/forward states
    camera.quaternion.slerpQuaternions(fromQ.current, toQ.current, progress.current.t);

    // Derive position from orientation so the camera stays on the sphere surface.
    // Camera looks in its local -Z; world forward = rotate [0,0,-1] by quaternion.
    // Position = -worldForward * distance (camera always points at origin).
    _fwd
      .set(0, 0, -1)
      .applyQuaternion(camera.quaternion)
      .negate()
      .multiplyScalar(DISTANCE_FROM_FACE);
    camera.position.copy(_fwd);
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

    // Snapshot current orientation as start quaternion
    fromQ.current.copy(camera.quaternion);
    // Build target quaternion from the desired face position + up
    toQ.current.copy(buildLookAtQuaternion(target.position, target.up));

    progress.current.t = 0;
    isAnimating.current = true;

    if (tweenRef.current) tweenRef.current.kill();

    tweenRef.current = gsap.to(progress.current, {
      t: 1,
      duration: 0.85,
      ease: "power2.inOut",
      onComplete: () => {
        isAnimating.current = false;
        tweenRef.current = null;
        // Snap to exact target so floating-point drift doesn't accumulate
        camera.position.set(...target.position);
        camera.up.set(...target.up);
        camera.lookAt(0, 0, 0);
        onTransitionEnd?.();
      },
    });

    return () => {
      if (tweenRef.current) tweenRef.current.kill();
    };
  }, [currentFace]);

  return null;
}
