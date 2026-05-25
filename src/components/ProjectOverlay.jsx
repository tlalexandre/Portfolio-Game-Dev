import { useRef, useEffect, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { EchoesOfHomeProject } from './projects/EchoesOfHomeProject'
import { ChromaProject }        from './projects/ChromaProject'
import { SmallProjectOverlay }  from './projects/SmallProjectOverlay'

// ─── Small-project data ────────────────────────────────────────────────────

const SMALL_PROJECTS = {
  'neon-defence': {
    name:      'Neon Defence',
    subtitle:  'Tower Defence · JavaScript · DevGames 2023 · 1st Place',
    gradient:  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    tags:      ['JavaScript', 'Phaser.js', 'Game Jam', '1st Place'],
    body: [
      'A tower-defence game built solo in Phaser.js over a 48-hour game jam. Placed 1st out of all entries at DevGames 2023.',
      'Enemies follow procedurally generated paths; towers are drag-and-drop placed with real-time cost feedback. All art is custom pixel work produced during the jam window.',
    ],
    link:      'https://banditcook.itch.io/',
    linkLabel: '↗ Play on itch.io',
  },
  'hackathon': {
    name:      'Hackathon Project',
    subtitle:  '[Event name] · 2nd Place',
    gradient:  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    tags:      ['Game Jam', '2nd Place'],
    body: [
      '[Description of the hackathon project — what was the brief, what did you build, what stack did you use, what made it earn 2nd place?]',
    ],
    link:      null,
  },
  'unpatched': {
    name:      'UNPATCHED',
    subtitle:  'Game Design Exercise · Concept & GDD',
    gradient:  'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    tags:      ['Game Design', 'GDD', 'Concept'],
    body: [
      'A game design document and concept exploration. [Describe the core mechanic or premise — what makes UNPATCHED interesting as a design?]',
      '[What constraints or questions drove the design? What would the player experience?]',
    ],
    link:      null, // add link to GDD/concept doc when published
  },
}

// ─── Route map ─────────────────────────────────────────────────────────────

const PROJECT_COMPONENTS = {
  echoes:  EchoesOfHomeProject,
  chroma:  ChromaProject,
  // Small projects share one generic overlay, pre-filled with their data.
  ...Object.fromEntries(
    Object.entries(SMALL_PROJECTS).map(([id, data]) => [
      id,
      (props) => <SmallProjectOverlay {...props} project={data} />,
    ])
  ),
}

// ─── Overlay ───────────────────────────────────────────────────────────────

/**
 * Full-screen overlay with a clip-path "dive through the face" transition.
 *
 * - GSAP owns clipPath entirely (never set via React style prop) to avoid
 *   the React/GSAP override conflict.
 * - useLayoutEffect sets the closed state before first paint → no flash.
 * - currentProject lags behind activeProject during exit so the content
 *   stays rendered while the circle is contracting.
 */
export function ProjectOverlay({ activeProject, onClose }) {
  const overlayRef = useRef(null)
  const tweenRef   = useRef(null)

  const [currentProject, setCurrentProject] = useState(null)

  useLayoutEffect(() => {
    if (overlayRef.current) {
      gsap.set(overlayRef.current, { clipPath: 'circle(0% at 50% 50%)' })
    }
  }, [])

  useEffect(() => {
    if (!activeProject || !overlayRef.current) return

    setCurrentProject(activeProject)
    tweenRef.current?.kill()
    tweenRef.current = gsap.to(overlayRef.current, {
      clipPath: 'circle(150% at 50% 50%)',
      duration: 0.65,
      ease: 'power2.out',
    })
  }, [activeProject])

  const handleClose = () => {
    if (!overlayRef.current) return

    tweenRef.current?.kill()
    tweenRef.current = gsap.to(overlayRef.current, {
      clipPath: 'circle(0% at 50% 50%)',
      duration: 0.5,
      ease: 'power2.in',
      onComplete: () => {
        setCurrentProject(null)
        onClose()
        window.dispatchEvent(new CustomEvent('camera:reset'))
      },
    })
  }

  const Content = currentProject ? PROJECT_COMPONENTS[currentProject] : null

  return (
    <div
      ref={overlayRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: '#0a0a12',
        overflowY: 'auto',
        pointerEvents: currentProject ? 'auto' : 'none',
      }}
    >
      {Content && <Content onClose={handleClose} />}
    </div>
  )
}
