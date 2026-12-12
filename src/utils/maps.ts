export interface GeoPoint {
  lat: number;
  lng: number;
}

/** Google Maps embed centred on an exact pin (no API key required). */
export function mapEmbedUrl({ lat, lng }: GeoPoint, language: string): string {
  return `https://www.google.com/maps?q=${lat},${lng}&z=16&hl=${language}&output=embed`;
}

/** Opens Google Maps (the app on phones) with a route from the visitor's location. */
export function directionsUrl({ lat, lng }: GeoPoint): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}
