export interface CountryConfig {
  code: string;
  name: string;
  flag: string;
  currencyCode: string;
  symbol: string;
  rate: number;
  decimals: number;
  defaultCity: string;
  defaultZip: string;
}

export const COUNTRIES: CountryConfig[] = [
  {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currencyCode: 'USD',
    symbol: '$',
    rate: 1,
    decimals: 2,
    defaultCity: 'Seattle',
    defaultZip: '98103',
  },
  {
    code: 'IN',
    name: 'India',
    flag: '🇮🇳',
    currencyCode: 'INR',
    symbol: '₹',
    rate: 84.5,
    decimals: 0,
    defaultCity: 'Bengaluru',
    defaultZip: '560001',
  },
  {
    code: 'UK',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currencyCode: 'GBP',
    symbol: '£',
    rate: 0.79,
    decimals: 2,
    defaultCity: 'London',
    defaultZip: 'SW1A 1AA',
  },
  {
    code: 'DE',
    name: 'Germany (EU)',
    flag: '🇩🇪',
    currencyCode: 'EUR',
    symbol: '€',
    rate: 0.92,
    decimals: 2,
    defaultCity: 'Berlin',
    defaultZip: '10115',
  },
  {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    currencyCode: 'CAD',
    symbol: 'CA$',
    rate: 1.38,
    decimals: 2,
    defaultCity: 'Toronto',
    defaultZip: 'M5V 2T6',
  },
  {
    code: 'JP',
    name: 'Japan',
    flag: '🇯🇵',
    currencyCode: 'JPY',
    symbol: '¥',
    rate: 152,
    decimals: 0,
    defaultCity: 'Tokyo',
    defaultZip: '100-0001',
  },
  {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    currencyCode: 'AUD',
    symbol: 'A$',
    rate: 1.53,
    decimals: 2,
    defaultCity: 'Sydney',
    defaultZip: '2000',
  },
];
