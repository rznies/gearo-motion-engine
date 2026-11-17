/**
 * Gearo AI Design Tokens & Motion Constants
 * Sourced directly from gearo.ai production branding
 */

export const GEARO_BRAND = {
  colors: {
    primary: '#E85D24', // Industrial Orange
    primaryHover: '#D44F18',
    primaryLight: '#FFF4EE', // Soft Orange Tint
    dark: '#111315', // Rich Deep Industrial Charcoal
    darkCard: '#1A1D20',
    darkBorder: '#2A2E33',
    background: '#0D0E10',
    surface: '#16191D',
    border: '#2A2E33',
    blue: '#1E6AC7', // Tech Blue
    green: '#10B981', // Verified Badge Green
    red: '#EF4444',
  },
  typography: {
    fontSans: 'Inter, ui-sans-serif, system-ui, sans-serif',
    fontMono: 'JetBrains Mono, monospace',
  },
  domain: 'gearo.ai',
  supportPhone: '+91 97306 94934',
  location: 'Bhosari MIDC, Pune, Maharashtra',
};

export const VIDEO_CONFIG = {
  fps: 30,
  durationInFrames: 630, // 21 seconds @ 30fps
  width: 1920,
  height: 1080,
  vertical: {
    width: 1080,
    height: 1920,
  },
};
