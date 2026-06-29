import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'

/**
 * Widens the camera's (vertical) FOV on narrow / portrait viewports so the
 * cube's side edges stay visible — on a tall phone a fixed 70° FOV crops the
 * face to the screen width and hides the rest of the cube.
 *
 * Only touches camera.fov, so CameraRig's position/dive math is unaffected.
 * Reacts to resize via useThree's `size`.
 */
const BASE_FOV = 70

function fovForAspect(aspect) {
  if (aspect >= 1.3) return BASE_FOV   // desktop / landscape
  if (aspect >= 1.0) return 76         // square-ish / small landscape
  if (aspect >= 0.7) return 84         // tablet portrait / large phone landscape
  return 92                            // phone portrait
}

export function ResponsiveCamera() {
  const { camera, size } = useThree()

  useEffect(() => {
    const fov = fovForAspect(size.width / size.height)
    if (camera.fov !== fov) {
      camera.fov = fov
      camera.updateProjectionMatrix()
    }
  }, [camera, size.width, size.height])

  return null
}
