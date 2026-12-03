export const colors = {
  primary: '#0F766E',
  primaryDark: '#115E59',
  background: '#FFFFFF',
  surface: '#F8FAFC',
  border: '#E2E8F0',
  text: '#0F172A',
  textMuted: '#64748B',
  success: '#16A34A',
  danger: '#DC2626',
} as const;

export type Colors = typeof colors;
