export const colors = {
  background: '#FFF8F0',
  primary: '#FF6B6B',
  accent: '#A8E6CF',
  gold: '#FFD93D',
  text: '#2D2D2D',
  textLight: '#888888',
  cardBg: '#FFFFFF',
  border: '#F0E6E6',
  did: '#A8E6CF',
  received: '#A8C6FF',
  witnessed: '#FFD93D',
};

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  full: 9999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

// Realme 11x dimensions (1080 x 2400, 20:9 aspect ratio)
export const dimensions = {
  width: 1080,
  height: 2400,
  statusBar: 44,
  tabBar: 60,
  header: 56,
};

export const categoryMeta = {
  did: { label: 'Did', emoji: '✅', color: colors.did },
  received: { label: 'Received', emoji: '🎁', color: colors.received },
  witnessed: { label: 'Witnessed', emoji: '👀', color: colors.witnessed },
} as const;
