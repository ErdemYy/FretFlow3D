export const colors = {
  background: '#030812',
  backgroundRaised: '#07111F',
  surface: '#0B1627',
  surfaceSoft: '#101D31',
  surfaceBright: '#16253C',
  border: 'rgba(149, 174, 214, 0.18)',
  borderStrong: 'rgba(149, 174, 214, 0.34)',
  text: '#F7F9FF',
  textMuted: '#9BA9C2',
  textSubtle: '#697891',
  violet: '#8B5CF6',
  violetBright: '#A970FF',
  cyan: '#18C8FF',
  teal: '#16E0C1',
  gold: '#FFCF66',
  amber: '#FF9D42',
  red: '#FF6678',
  green: '#35E38A',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 } as const;
export const radii = { sm: 10, md: 16, lg: 22, xl: 28, pill: 999 } as const;
export const fontFamilies = {
  heading: {
    regular: 'PlusJakartaSans_400Regular',
    medium: 'PlusJakartaSans_500Medium',
    semibold: 'PlusJakartaSans_600SemiBold',
    bold: 'PlusJakartaSans_700Bold',
    extrabold: 'PlusJakartaSans_800ExtraBold',
  },
  body: {
    regular: 'Manrope_400Regular',
    medium: 'Manrope_500Medium',
    semibold: 'Manrope_600SemiBold',
    bold: 'Manrope_700Bold',
    extrabold: 'Manrope_800ExtraBold',
  },
} as const;

export const typography = {
  display: { fontFamily: fontFamilies.heading.extrabold, fontSize: 38, lineHeight: 45, letterSpacing: -1.25 },
  h1: { fontFamily: fontFamilies.heading.extrabold, fontSize: 30, lineHeight: 38, letterSpacing: -0.75 },
  h2: { fontFamily: fontFamilies.heading.bold, fontSize: 22, lineHeight: 29, letterSpacing: -0.35 },
  h3: { fontFamily: fontFamilies.heading.bold, fontSize: 17, lineHeight: 23, letterSpacing: -0.15 },
  body: { fontFamily: fontFamilies.body.regular, fontSize: 15, lineHeight: 23, letterSpacing: 0 },
  label: { fontFamily: fontFamilies.body.bold, fontSize: 13, lineHeight: 19, letterSpacing: 0.05 },
  caption: { fontFamily: fontFamilies.body.medium, fontSize: 12, lineHeight: 18, letterSpacing: 0.08 },
} as const;
export const shadows = {
  glow: { shadowColor: colors.violet, shadowOpacity: 0.38, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 10 },
  card: { shadowColor: colors.black, shadowOpacity: 0.32, shadowRadius: 16, shadowOffset: { width: 0, height: 10 }, elevation: 8 },
} as const;

export const gradients = {
  brand: ['#9B4DFF', '#4E63FF', '#00B9FF'] as const,
  dark: ['rgba(16,29,49,0.96)', 'rgba(5,11,21,0.98)'] as const,
  warm: ['rgba(255,170,65,0.38)', 'rgba(12,17,28,0.05)'] as const,
  cool: ['rgba(24,200,255,0.26)', 'rgba(12,17,28,0.05)'] as const,
} as const;
