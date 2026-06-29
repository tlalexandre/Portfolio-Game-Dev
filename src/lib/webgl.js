/**
 * True if the browser can create a WebGL context. Used to decide whether to
 * mount the 3D cube scene or fall back to a plain HTML view (locked-down work
 * machines, very old devices, or GPUs with WebGL disabled).
 */
export function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}
