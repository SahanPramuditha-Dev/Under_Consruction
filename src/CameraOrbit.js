export const FREE_ORBIT_MIN_DISTANCE = 18;
export const FREE_ORBIT_MIN_ELEVATION = 0.12;
export const FREE_ORBIT_MAX_ELEVATION = 1.2;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function rotateCameraOrbit(azimuth, elevation, deltaX, deltaY, viewportHeight) {
  const radiansPerPixel = Math.PI * 2 / Math.max(1, viewportHeight);
  return {
    azimuth: azimuth - deltaX * radiansPerPixel,
    elevation: clamp(
      elevation - deltaY * radiansPerPixel,
      FREE_ORBIT_MIN_ELEVATION,
      FREE_ORBIT_MAX_ELEVATION
    )
  };
}

export function scaleCameraOrbitDistance(distance, scale, minDistance, maxDistance) {
  return clamp(distance * scale, minDistance, maxDistance);
}
