/**
 * GeoPoint type definition
 *
 * Represents geographic coordinates and related types
 */

/**
 * Basic geographic point with latitude and longitude
 */
export interface GeoPoint {
  latitude: number;
  longitude: number;
}

/**
 * Extended geographic point with optional altitude and accuracy
 */
export interface GeoPointExtended extends GeoPoint {
  altitude?: number; // In meters above sea level
  accuracy?: number; // Accuracy radius in meters
  altitudeAccuracy?: number; // Altitude accuracy in meters
}

/**
 * Geographic bounding box defined by southwest and northeast corners
 */
export interface GeoBoundingBox {
  southwest: GeoPoint;
  northeast: GeoPoint;
}

/**
 * Geographic circle defined by center point and radius
 */
export interface GeoCircle {
  center: GeoPoint;
  radius: number; // In meters
}

/**
 * Distance units for geographic calculations
 */
export enum DistanceUnit {
  METERS = "meters",
  KILOMETERS = "kilometers",
  MILES = "miles",
  FEET = "feet",
}

/**
 * Options for distance calculations between points
 */
export interface DistanceOptions {
  unit?: DistanceUnit;
  spherical?: boolean; // Whether to use spherical calculation (more accurate for Earth)
}
