/**
 * Locale type definition
 *
 * Represents locale identifiers according to BCP 47 standard
 */

/**
 * Common language codes (ISO 639-1)
 */
export enum LanguageCode {
  EN = "en", // English
  ES = "es", // Spanish
  FR = "fr", // French
  DE = "de", // German
  IT = "it", // Italian
  PT = "pt", // Portuguese
  RU = "ru", // Russian
  ZH = "zh", // Chinese
  JA = "ja", // Japanese
  KO = "ko", // Korean
  AR = "ar", // Arabic
  HI = "hi", // Hindi
  TR = "tr", // Turkish
  NL = "nl", // Dutch
  SV = "sv", // Swedish
  PL = "pl", // Polish
}

/**
 * Common country/region codes (ISO 3166-1 alpha-2)
 */
export enum CountryCode {
  US = "US", // United States
  GB = "GB", // United Kingdom
  CA = "CA", // Canada
  AU = "AU", // Australia
  DE = "DE", // Germany
  FR = "FR", // France
  ES = "ES", // Spain
  IT = "IT", // Italy
  JP = "JP", // Japan
  CN = "CN", // China
  BR = "BR", // Brazil
  IN = "IN", // India
  RU = "RU", // Russia
  MX = "MX", // Mexico
  ZA = "ZA", // South Africa
  AE = "AE", // United Arab Emirates
}

/**
 * Locale interface
 */
export interface Locale {
  code: string; // Full locale code (e.g., 'en-US')
  language: LanguageCode | string;
  country?: CountryCode | string;
  name: string;
  direction: "ltr" | "rtl";
}

/**
 * Locale formatting options
 */
export interface LocaleFormatOptions {
  dateFormat?: "short" | "medium" | "long" | "full";
  timeFormat?: "12h" | "24h";
  numberFormat?: "decimal" | "percent" | "currency";
}
