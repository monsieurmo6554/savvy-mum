/**
 * Currency utility for location-based currency detection
 */

export type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'CAD' | 'AUD';

export interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  name: string;
}

const currencies: Record<CurrencyCode, CurrencyInfo> = {
  USD: { code: 'USD', symbol: '$', name: 'US Dollar' },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound' },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro' },
  CAD: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
};

// Map of country codes to currencies
const countryToCurrency: Record<string, CurrencyCode> = {
  US: 'USD',
  GB: 'GBP',
  UK: 'GBP',
  DE: 'EUR',
  FR: 'EUR',
  IT: 'EUR',
  ES: 'EUR',
  NL: 'EUR',
  BE: 'EUR',
  AT: 'EUR',
  IE: 'EUR',
  PT: 'EUR',
  CA: 'CAD',
  AU: 'AUD',
  NZ: 'AUD',
};

// Detect currency based on browser locale/timezone
export function detectCurrency(): CurrencyCode {
  try {
    // Method 1: Check browser language
    const language = navigator.language || (navigator as any).userLanguage || 'en-US';
    const countryFromLang = language.split('-')[1]?.toUpperCase();

    if (countryFromLang && countryToCurrency[countryFromLang]) {
      return countryToCurrency[countryFromLang];
    }

    // Method 2: Check timezone for US detection
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (timezone && timezone.startsWith('America/')) {
      // Check for US timezones specifically
      const usTimezones = [
        'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
        'America/Phoenix', 'America/Anchorage', 'America/Honolulu', 'America/Detroit',
        'America/Indianapolis', 'America/Boise', 'America/Juneau'
      ];
      if (usTimezones.some(tz => timezone.includes(tz.split('/')[1]))) {
        return 'USD';
      }
    }

    // Method 3: Check locale for currency formatting
    const locale = Intl.NumberFormat().resolvedOptions().locale;
    if (locale.includes('US') || locale.includes('en-US')) {
      return 'USD';
    }

  } catch (e) {
    console.log('Currency detection failed, defaulting to USD');
  }

  // Default to USD for hackathon (US-based)
  return 'USD';
}

export function getCurrencyInfo(code?: CurrencyCode): CurrencyInfo {
  return currencies[code || detectCurrency()];
}

export function formatCurrency(amount: number, code?: CurrencyCode): string {
  const currency = getCurrencyInfo(code);
  return `${currency.symbol}${amount.toFixed(2)}`;
}

export function formatCurrencyShort(amount: number, code?: CurrencyCode): string {
  const currency = getCurrencyInfo(code);
  // Remove trailing zeros for whole numbers
  const formatted = amount % 1 === 0 ? amount.toString() : amount.toFixed(2);
  return `${currency.symbol}${formatted}`;
}

// Convert GBP amounts to detected currency (approximate rates)
const conversionRates: Record<CurrencyCode, number> = {
  GBP: 1,
  USD: 1.27, // £1 = $1.27
  EUR: 1.17,
  CAD: 1.72,
  AUD: 1.93,
};

export function convertFromGBP(gbpAmount: number, targetCurrency?: CurrencyCode): number {
  const currency = targetCurrency || detectCurrency();
  const rate = conversionRates[currency];
  return Math.round(gbpAmount * rate * 100) / 100;
}

export function formatConvertedAmount(gbpAmount: number, targetCurrency?: CurrencyCode): string {
  const currency = targetCurrency || detectCurrency();
  const converted = convertFromGBP(gbpAmount, currency);
  return formatCurrencyShort(converted, currency);
}
