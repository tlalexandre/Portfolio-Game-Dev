import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";

const DISTANCE_FROM_FACE = 0.3;

// faceRight / faceUp: world-space vectors for the face panel's +U (screen-right)
// and +V (screen-up) axes, derived from cross(forward, up) per face.
// These let camera:dive offset the zoom target toward a specific card on the face.
export const FACE_CAMERA = {
  front:  { position: [0, 0,  DISTANCE_FROM_FACE], up: [0, 1, 0],  faceRight: [ 1, 0,  0], faceUp: [0, 1, 0] },
  right:  { position: [ DISTANCE_FROM_FACE, 0, 0], up: [0, 1, 0],  faceRight: [ 0, 0, -1], faceUp: [0, 1, 0] },
  back:   { position: [0, 0, -DISTANCE_FROM_FACE], up: [0, 1, 0],  faceRight: [-1, 0,  0], faceUp: [0, 1, 0] },
  left:   { position: [-DISTANCE_FROM_FACE, 0, 0], up: [0, 1, 0],  faceRight: [ 0, 0,  1], faceUp: [0, 1, 0] },
  top:    { position: [0,  DISTANCE_FROM_FACE, 0], up: [0, 0, -1], faceRight: [ 1, 0,  0], faceUp: [0, 0, -1] },
  bottom: { position: [0, -DISTANCE_FROM_FACE, 0], up: [0, 0,  1], faceRight: [ 1, 0,  0], faceUp: [0, 0,  1] },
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
  const progress    = useRef({ t: 0 });
  const fromQ       = useRef(new THREE.Quaternion());
  const toQ         = useRef(new THREE.Quaternion());
  const tweenRef    = useRef(null);   // orientation slerp tween (face transitions)
  const posTweenRef = useRef(null);   // position tween (dive / reset)
  const isAnimating = useRef(false);  // true while face-transition slerp runs
  const isDiving    = useRef(false);  // true while dive or reset position tween runs

  // Mirror prop into a ref so event handlers can read the current face without
  // being recreated every time currentFace changes.
  const currentFaceRef = useRef(currentFace);
  useEffect(() => { currentFaceRef.current = currentFace; }, [currentFace]);

  // ── useFrame: drives orientation slerp during face transitions ──────────
  useFrame(() => {
    if (!isAnimating.current) return;

    camera.quaternion.slerpQuaternions(fromQ.current, toQ.current, progress.current.t);

    _fwd
      .set(0, 0, -1)
      .applyQuaternion(camera.quaternion)
      .negate()
      .multiplyScalar(DISTANCE_FROM_FACE);
    camera.position.copy(_fwd);
  });

  // ── Face transition (currentFace change) ────────────────────────────────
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

    fromQ.current.copy(camera.quaternion);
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

  // ── camera:dive — zoom toward the face, then open the overlay ───────────
  useEffect(() => {
    const handler = (e) => {
      if (isDiving.current) return;

      const target = FACE_CAMERA[currentFaceRef.current];
      if (!target) return;

      // Kill any in-progress face transition so useFrame stops overriding position.
      if (tweenRef.current) {
        tweenRef.current.kill();
        tweenRef.current = null;
        isAnimating.current = false;
      }
      if (posTweenRef.current) {
        posTweenRef.current.kill();
        posTweenRef.current = null;
      }

      isDiving.current = true;

      // Base dive target: negate the resting position so the camera ends up
      // on the far side of the cube, right against the face wall (~0.2 units
      // away — safe with near = 0.01).
      const [px, py, pz]       = target.position;
      const [rx, ry, rz]       = target.faceRight ?? [0, 0, 0];
      const [ux, uy, uz]       = target.faceUp    ?? [0, 1, 0];
      const { project, offset = { u: 0, v: 0 } } = e.detail;

      // Apply optional face-space offset so the zoom can aim at a specific
      // card rather than the face centre. offset.u shifts along the face's
      // screen-right axis; offset.v shifts along screen-up.
      const diveX = -px + rx * offset.u + ux * offset.v;
      const diveY = -py + ry * offset.u + uy * offset.v;
      const diveZ = -pz + rz * offset.u + uz * offset.v;

      posTweenRef.current = gsap.to(camera.position, {
        x: diveX,
        y: diveY,
        z: diveZ,
        duration: 0.52,
        ease: "power2.in",
        onComplete: () => {
          posTweenRef.current = null;
          window.dispatchEvent(
            new CustomEvent("project:enter", { detail: project })
          );
        },
      });
    };

    window.addEventListener("camera:dive", handler);
    return () => window.removeEventListener("camera:dive", handler);
  }, [camera]);

  // ── camera:reset — pull back to resting position (called on overlay close) ─
  useEffect(() => {
    const handler = () => {
      if (posTweenRef.current) {
        posTweenRef.current.kill();
        posTweenRef.current = null;
      }

      const target = FACE_CAMERA[currentFaceRef.current];
      if (!target) {
        isDiving.current = false;
        return;
      }

      // Keep isDiving true while pulling back so a new dive can't fire
      // mid-animation. The cube fades in (0.15 s) almost immediately, then
      // the user watches the camera ease back over 0.7 s — the mirror of the
      // zoom-in that happened on entry.
      posTweenRef.current = gsap.to(camera.position, {
        x: target.position[0],
        y: target.position[1],
        z: target.position[2],
        duration: 0.7,
        ease: "power2.out",
        onComplete: () => {
          isDiving.current = false; // allow dive again only once fully reset
          posTweenRef.current = null;
          // Snap to exact value to prevent floating-point drift
          camera.position.set(...target.position);
          camera.up.set(...target.up);
          camera.lookAt(0, 0, 0);
        },
      });
    };

    window.addEventListener("camera:reset", handler);
    return () => window.removeEventListener("camera:reset", handler);
  }, [camera]);

  return null;
}
