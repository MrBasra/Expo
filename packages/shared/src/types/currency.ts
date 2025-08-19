/**
 * Currency type definition
 *
 * Represents currency codes according to ISO 4217 standard
 */

/**
 * Common currency codes
 */
export enum CurrencyCode {
  USD = "USD", // United States Dollar
  EUR = "EUR", // Euro
  GBP = "GBP", // British Pound
  JPY = "JPY", // Japanese Yen
  CAD = "CAD", // Canadian Dollar
  AUD = "AUD", // Australian Dollar
  CHF = "CHF", // Swiss Franc
  CNY = "CNY", // Chinese Yuan
  INR = "INR", // Indian Rupee
  BRL = "BRL", // Brazilian Real
  RUB = "RUB", // Russian Ruble
  KRW = "KRW", // South Korean Won
  TRY = "TRY", // Turkish Lira
  ZAR = "ZAR", // South African Rand
  MXN = "MXN", // Mexican Peso
  SGD = "SGD", // Singapore Dollar
  NZD = "NZD", // New Zealand Dollar
  SEK = "SEK", // Swedish Krona
  NOK = "NOK", // Norwegian Krone
  DKK = "DKK", // Danish Krone
}

/**
 * Currency interface
 */
export interface Currency {
  code: CurrencyCode | string;
  symbol: string;
  name: string;
  decimalPlaces: number;
}

/**
 * Money value with currency
 */
export interface MoneyAmount {
  amount: number;
  currency: CurrencyCode | string;
}

/**
 * Currency formatting options
 */
export interface CurrencyFormatOptions {
  style?: "symbol" | "code" | "name";
  showDecimalPlaces?: boolean;
  locale?: string;
}
