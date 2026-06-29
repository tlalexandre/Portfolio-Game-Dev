import './index.css'
import { useState, useEffect, useMemo } from 'react'
import Scene from './components/Scene'
import { ProjectOverlay } from './components/ProjectOverlay'
import LoadingScreen from './components/LoadingScreen'
import WebGLFallback from './components/WebGLFallback'
import { hasWebGL } from './lib/webgl'

export default function App() {
  const [activeProject, setActiveProject] = useState(null)
  const supportsWebGL = useMemo(() => hasWebGL(), [])

  // Face CTAs fire 'project:enter' with the project ID as detail.
  // Listening here keeps the event off the prop chain.
  useEffect(() => {
    const handler = (e) => setActiveProject(e.detail)
    window.addEventListener('project:enter', handler)
    return () => window.removeEventListener('project:enter', handler)
  }, [])

  return (
    <>
      {/* 3D cube + navigation — fades out when a project is open.
          Falls back to a plain HTML menu if WebGL is unavailable. */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: activeProject ? 0 : 1,
        // Slow fade-out when diving in (0.4 s), fast fade-in on return (0.15 s)
        // so the user spends more time seeing the camera pull back, not waiting
        // for the cube to appear.
        transition: activeProject ? 'opacity 0.4s ease' : 'opacity 0.15s ease',
        pointerEvents: activeProject ? 'none' : 'auto',
        overflowY: supportsWebGL ? 'hidden' : 'auto',
      }}>
        {supportsWebGL ? <Scene /> : <WebGLFallback />}
      </div>

      {/* Loading veil while the 3D scene streams in (WebGL path only) */}
      {supportsWebGL && <LoadingScreen />}

      {/* Full-screen project overlay */}
      <ProjectOverlay
        activeProject={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  )
}
