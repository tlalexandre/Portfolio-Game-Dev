import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'

const MOVE_SPEED = 0.05
const MOUSE_SENSITIVITY = 0.005

export function useDebugCamera() {
  const { camera } = useThree()
  const keysPressed = useRef({})
  const mouseRotation = useRef({ x: 0, y: 0 })
  const isDebugMode = useRef(false)
  const [debugEnabled, setDebugEnabled] = useDebugCamera.useState?.(false) ?? false

  // Direction vectors
  const direction = useRef({ forward: 0, right: 0, up: 0 })

  useEffect(() => {
    // Toggle debug mode with 'Ctrl+D'
    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === 'd' && e.ctrlKey) {
        isDebugMode.current = !isDebugMode.current
        console.log(`Debug camera mode: ${isDebugMode.current ? 'ON' : 'OFF'}`)
        return
      }

      if (isDebugMode.current) {
        keysPressed.current[e.key.toLowerCase()] = true

        // Space to move up, Shift to move down
        if (e.key === ' ') keysPressed.current['space'] = true
        if (e.shiftKey) keysPressed.current['shift'] = true
      }
    }

    const handleKeyUp = (e) => {
      keysPressed.current[e.key.toLowerCase()] = false
      keysPressed.current['space'] = false
      keysPressed.current['shift'] = false
    }

    const handleMouseMove = (e) => {
      if (!isDebugMode.current) return

      mouseRotation.current.x += e.movementY * MOUSE_SENSITIVITY
      mouseRotation.current.y += e.movementX * MOUSE_SENSITIVITY

      // Clamp vertical rotation
      mouseRotation.current.x = Math.max(
        -Math.PI / 2,
        Math.min(Math.PI / 2, mouseRotation.current.x)
      )
    }

    const handleMouseEnter = () => {
      if (isDebugMode.current) {
        document.body.style.cursor = 'none'
      }
    }

    const handleMouseLeave = () => {
      document.body.style.cursor = 'auto'
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  // Update camera position based on input
  useEffect(() => {
    if (!isDebugMode.current) return

    const updateCamera = () => {
      // Reset direction
      direction.current = { forward: 0, right: 0, up: 0 }

      // WASD movement
      if (keysPressed.current['w']) direction.current.forward += MOVE_SPEED
      if (keysPressed.current['s']) direction.current.forward -= MOVE_SPEED
      if (keysPressed.current['d']) direction.current.right += MOVE_SPEED
      if (keysPressed.current['a']) direction.current.right -= MOVE_SPEED
      if (keysPressed.current['space']) direction.current.up += MOVE_SPEED
      if (keysPressed.current['shift']) direction.current.up -= MOVE_SPEED

      // Apply camera rotation (mouse look)
      camera.rotation.order = 'YXZ'
      camera.rotation.y = mouseRotation.current.y
      camera.rotation.x = mouseRotation.current.x

      // Get camera direction vectors
      const forward = new Float32Array(3)
      const right = new Float32Array(3)
      const up = new Float32Array([0, 1, 0])

      // Forward vector (negative Z in camera space)
      forward[0] = -Math.sin(camera.rotation.y)
      forward[1] = 0
      forward[2] = -Math.cos(camera.rotation.y)

      // Right vector (positive X in camera space)
      right[0] = Math.cos(camera.rotation.y)
      right[1] = 0
      right[2] = -Math.sin(camera.rotation.y)

      // Update position
      camera.position.x +=
        forward[0] * direction.current.forward +
        right[0] * direction.current.right
      camera.position.y += direction.current.up
      camera.position.z +=
        forward[2] * direction.current.forward +
        right[2] * direction.current.right
    }

    const interval = setInterval(updateCamera, 1000 / 60)
    return () => clearInterval(interval)
  }, [camera])

  return {
    isDebugMode: isDebugMode.current,
    cameraPos: camera.position,
    cameraRot: camera.rotation,
  }
}
