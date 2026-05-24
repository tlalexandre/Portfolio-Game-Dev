import { useRef, useEffect } from "react";
import { useTexture } from "@react-three/drei";
import gsap from "gsap";

/**
 * Renders a crossfading image plane in the WebGL scene.
 * Accepts an array of pre-loaded image URLs and an activeIndex.
 * Transitions between images with a smooth opacity crossfade.
 *
 * @param {string[]} imageUrls   - Array of Vite-imported asset URLs (all pre-loaded on mount)
 * @param {number}   activeIndex - Which image to show (changes drive the crossfade)
 * @param {number[]} position    - [x, y, z] world position
 * @param {number[]} rotation    - [rx, ry, rz] Euler rotation (radians)
 * @param {number}   width       - Plane width in world units
 * @param {number}   height      - Plane height in world units
 */
export function FacePlane({ imageUrls, activeIndex = 0, position, rotation, width = 1, height = 0.55 }) {
  const textures = useTexture(imageUrls);
  const baseMat = useRef();
  const overlayMat = useRef();
  const tweenRef = useRef(null);
  // Track which texture the base layer is currently showing
  const prevIdxRef = useRef(0);

  useEffect(() => {
    const from = prevIdxRef.current;
    const to = activeIndex;
    if (to === from || !baseMat.current || !overlayMat.current) return;

    if (tweenRef.current) tweenRef.current.kill();

    prevIdxRef.current = to;

    // Base: continues showing the old image during the fade
    baseMat.current.map = textures[from];

    // Overlay: new image fades in from transparent
    overlayMat.current.map = textures[to];
    overlayMat.current.opacity = 0;

    tweenRef.current = gsap.to(overlayMat.current, {
      opacity: 1,
      duration: 0.65,
      ease: "power2.inOut",
      onComplete: () => {
        // Sync base so next transition has the right starting image
        if (baseMat.current) baseMat.current.map = textures[to];
        tweenRef.current = null;
      },
    });

    return () => {
      if (tweenRef.current) tweenRef.current.kill();
    };
  }, [activeIndex, textures]);

  return (
    <group position={position} rotation={rotation}>
      {/* Base: previous image, always opaque */}
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial ref={baseMat} map={textures[0]} />
      </mesh>
      {/* Overlay: new image fades in on top */}
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial ref={overlayMat} map={textures[0]} transparent opacity={1} />
      </mesh>
    </group>
  );
}
