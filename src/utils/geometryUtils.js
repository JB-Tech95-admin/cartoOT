// src/utils/geometryUtils.js
export function calculateGeodesicArea(latlngs) {
  if (latlngs.length < 3) return 0;

  const earthRadius = 6378137; // Rayon équatorial de la Terre en mètres
  let total = 0;

  for (let i = 0; i < latlngs.length; i++) {
    const p1 = latlngs[i];
    const p2 = latlngs[(i + 1) % latlngs.length];

    // Conversion en radians
    const lon1 = (p1.lng * Math.PI) / 180;
    const lat1 = (p1.lat * Math.PI) / 180;
    const lon2 = (p2.lng * Math.PI) / 180;
    const lat2 = (p2.lat * Math.PI) / 180;

    // Formule de l'aire géodésique (basée sur l'intégrale de Green sur une sphère)
    total += (lon2 - lon1) * (2 + Math.sin(lat1) + Math.sin(lat2));
  }

  const area = Math.abs((total * earthRadius * earthRadius) / 2);
  return area;
}