import { useCallback } from "react";
import { NAV_MAP } from "../hooks/useNavigation";

const FACE_LABELS = {
  front: "Hero",
  right: "Other Projects",
  back: "Chroma",
  left: "Echoes of Home",
  top: "About + Contact",
  bottom: "...",
};

const BTN =
  "pointer-events-auto w-10 h-10 flex items-center justify-center rounded-full " +
  "border border-white/20 text-white/50 hover:text-white/90 hover:border-white/50 " +
  "transition-all duration-200 text-lg select-none bg-black/20 backdrop-blur-sm z-50";

export function NavigationUI({ navigation }) {
  const { currentFace, navigate, isTransitioning } = navigation;

  const go = useCallback(
    (dir) => {
      console.log(`[Nav] Button clicked: ${dir}, isTransitioning: ${isTransitioning}`);
      if (!isTransitioning) {
        console.log(`[Nav] Navigating to ${dir}`);
        navigate(dir);
      } else {
        console.log(`[Nav] Still transitioning, ignoring ${dir} click`);
      }
    },
    [navigate, isTransitioning],
  );

  // ↑ button calls go("down") → lands on NAV_MAP[face].down
  // Hide it when that destination is the reserved bottom face
  const showUp = NAV_MAP[currentFace]?.down !== "bottom";

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {/* Up arrow — hidden when it would land on the reserved bottom face */}
      {showUp && (
      <button
        className={`${BTN}`}
        style={{
          position: "absolute",
          top: "24px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
        onClick={() => go("down")}
        aria-label="Navigate up"
      >
        ↑
      </button>
      )}

      {/* Left arrow */}
      <button
        className={`${BTN}`}
        style={{
          position: "absolute",
          left: "24px",
          top: "50%",
          transform: "translateY(-50%)",
        }}
        onClick={() => go("right")}
        aria-label="Navigate left"
      >
        ←
      </button>

      {/* Right arrow */}
      <button
        className={`${BTN}`}
        style={{
          position: "absolute",
          right: "24px",
          top: "50%",
          transform: "translateY(-50%)",
        }}
        onClick={() => go("left")}
        aria-label="Navigate right"
      >
        →
      </button>

      {/* Down arrow — always shown, leads to About+Contact (top) from horizontal faces */}
      <button
        className={`${BTN}`}
        style={{
          position: "absolute",
          bottom: "128px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
        onClick={() => go("up")}
        aria-label="Navigate down"
      >
        ↓
      </button>

      {/* Face label */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-[0.25em] uppercase font-light">
        {FACE_LABELS[currentFace]}
      </div>
    </div>
  );
}
