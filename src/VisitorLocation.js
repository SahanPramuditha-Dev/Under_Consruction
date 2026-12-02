function locationError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

export function getVisitorLocation(geolocation) {
  if (globalThis.isSecureContext === false) {
    return Promise.reject(locationError(
      'insecure-context',
      'Browser location requires a secure context.'
    ));
  }
  if (typeof geolocation?.getCurrentPosition !== 'function') {
    return Promise.reject(locationError(
      'unsupported',
      'Browser geolocation is unavailable.'
    ));
  }

  return new Promise((resolve, reject) => {
    geolocation.getCurrentPosition(position => {
      const latitude = Number(position?.coords?.latitude);
      const longitude = Number(position?.coords?.longitude);
      if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90 ||
        !Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
        reject(locationError('invalid-position', 'Browser returned invalid coordinates.'));
        return;
      }

      resolve({
        name: 'Your location',
        latitude,
        longitude,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
      });
    }, reject, {
      enableHighAccuracy: false,
      timeout: 20_000,
      maximumAge: 0
    });
  });
}

export function visitorLocationErrorMessage(error) {
  if (error?.code === 'insecure-context') {
    return 'Location requires HTTPS or localhost. Colombo remains active.';
  }
  if (error?.code === 'unsupported') {
    return 'This browser cannot provide location. Colombo remains active.';
  }
  if (error?.code === 1) {
    return 'Location is blocked for this site. Allow it in browser site settings, then retry. Colombo remains active.';
  }
  if (error?.code === 2) {
    return 'Your device could not determine its location. Check location services and retry. Colombo remains active.';
  }
  if (error?.code === 3) {
    return 'The location request timed out. Check location services and retry. Colombo remains active.';
  }
  if (error?.code === 'invalid-position') {
    return 'The browser returned invalid location data. Colombo remains active.';
  }
  return 'Your location could not be determined. Colombo remains active; check browser permissions and retry.';
}
