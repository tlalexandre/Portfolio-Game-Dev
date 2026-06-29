import { useCallback, useEffect, useState } from "react";
import { NAV_MAP } from "../hooks/useNavigation";
import { useIsMobile } from "../hooks/useIsMobile";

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

function SwipeHint() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("portfolio_hint_seen")) return;
    // Small delay so it appears after the loading screen clears
    const show = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(show);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const fade = setTimeout(() => setFading(true), 2800);
    const hide = setTimeout(() => {
      setVisible(false);
      localStorage.setItem("portfolio_hint_seen", "1");
    }, 3400);
    return () => { clearTimeout(fade); clearTimeout(hide); };
  }, [visible]);

  // Dismiss immediately on first swipe/touch
  useEffect(() => {
    if (!visible) return;
    const dismiss = () => {
      setFading(true);
      setTimeout(() => {
        setVisible(false);
        localStorage.setItem("portfolio_hint_seen", "1");
      }, 400);
    };
    window.addEventListener("touchstart", dismiss, { once: true });
    return () => window.removeEventListener("touchstart", dismiss);
  }, [visible]);

  if (!visible) return null;

  return (
    <div style={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "10px",
      pointerEvents: "none",
      transition: "opacity 0.5s ease",
      opacity: fading ? 0 : 1,
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        padding: "12px 22px",
        borderRadius: "99px",
        background: "rgba(0,0,0,0.55)",
        border: "1px solid rgba(255,255,255,0.12)",
        backdropFilter: "blur(8px)",
        color: "rgba(255,255,255,0.7)",
        fontSize: "18px",
        letterSpacing: "0.05em",
      }}>
        ← <span style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>swipe</span> →
      </div>
      <span style={{ fontSize: "18px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.05em" }}>↑ ↓</span>
    </div>
  );
}

export function NavigationUI({ navigation }) {
  const { currentFace, navigate, isTransitioning } = navigation;
  const isMobile = useIsMobile();

  const go = useCallback(
    (dir) => {
      if (!isTransitioning) navigate(dir);
    },
    [navigate, isTransitioning],
  );

  // ↑ button calls go("down") → lands on NAV_MAP[face].down
  // Hide it when that destination is the reserved bottom face
  const showUp = NAV_MAP[currentFace]?.down !== "bottom";

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {isMobile ? (
        <SwipeHint />
      ) : (
        <>
          {/* Up arrow — hidden when it would land on the reserved bottom face */}
          {showUp && (
            <button
              className={`${BTN}`}
              style={{ position: "absolute", top: "24px", left: "50%", transform: "translateX(-50%)" }}
              onClick={() => go("down")}
              aria-label="Navigate up"
            >
              ↑
            </button>
          )}

          {/* Left arrow */}
          <button
            className={`${BTN}`}
            style={{ position: "absolute", left: "24px", top: "50%", transform: "translateY(-50%)" }}
            onClick={() => go("right")}
            aria-label="Navigate left"
          >
            ←
          </button>

          {/* Right arrow */}
          <button
            className={`${BTN}`}
            style={{ position: "absolute", right: "24px", top: "50%", transform: "translateY(-50%)" }}
            onClick={() => go("left")}
            aria-label="Navigate right"
          >
            →
          </button>

          {/* Down arrow */}
          <button
            className={`${BTN}`}
            style={{ position: "absolute", bottom: "128px", left: "50%", transform: "translateX(-50%)" }}
            onClick={() => go("up")}
            aria-label="Navigate down"
          >
            ↓
          </button>
        </>
      )}

      {/* Face label */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-[0.25em] uppercase font-light">
        {FACE_LABELS[currentFace]}
      </div>
    </div>
  );
}
