import type { ColorMood, ColorScheme } from '../types';

export const colorSchemes: Record<ColorMood, ColorScheme[]> = {
  blue: [
    {
      primary: '#3B82F6',
      secondary: '#1E40AF',
      accent: '#60A5FA',
      background: '#F8FAFC',
      text: '#1E293B',
      textSecondary: '#64748B',
    },
    {
      primary: '#0EA5E9',
      secondary: '#0369A1',
      accent: '#38BDF8',
      background: '#F0F9FF',
      text: '#0F172A',
      textSecondary: '#475569',
    },
  ],
  purple: [
    {
      primary: '#8B5CF6',
      secondary: '#6D28D9',
      accent: '#A78BFA',
      background: '#FAF5FF',
      text: '#1E1B4B',
      textSecondary: '#6B7280',
    },
    {
      primary: '#A855F7',
      secondary: '#7C3AED',
      accent: '#C084FC',
      background: '#FDF4FF',
      text: '#3B0764',
      textSecondary: '#6B21A8',
    },
  ],
  green: [
    {
      primary: '#10B981',
      secondary: '#047857',
      accent: '#34D399',
      background: '#F0FDF4',
      text: '#064E3B',
      textSecondary: '#6B7280',
    },
    {
      primary: '#22C55E',
      secondary: '#16A34A',
      accent: '#4ADE80',
      background: '#F7FEF9',
      text: '#14532D',
      textSecondary: '#4B5563',
    },
  ],
  warm: [
    {
      primary: '#F59E0B',
      secondary: '#D97706',
      accent: '#FBBF24',
      background: '#FFFBEB',
      text: '#78350F',
      textSecondary: '#92400E',
    },
    {
      primary: '#EF4444',
      secondary: '#DC2626',
      accent: '#F87171',
      background: '#FEF2F2',
      text: '#7F1D1D',
      textSecondary: '#991B1B',
    },
  ],
  monochrome: [
    {
      primary: '#1F2937',
      secondary: '#111827',
      accent: '#4B5563',
      background: '#F9FAFB',
      text: '#111827',
      textSecondary: '#6B7280',
    },
    {
      primary: '#374151',
      secondary: '#1F2937',
      accent: '#6B7280',
      background: '#FFFFFF',
      text: '#0F172A',
      textSecondary: '#64748B',
    },
  ],
  random: [
    {
      primary: '#EC4899',
      secondary: '#BE185D',
      accent: '#F472B6',
      background: '#FDF2F8',
      text: '#831843',
      textSecondary: '#9D174D',
    },
    {
      primary: '#14B8A6',
      secondary: '#0F766E',
      accent: '#2DD4BF',
      background: '#F0FDFA',
      text: '#134E4A',
      textSecondary: '#115E59',
    },
  ],
};

export const getRandomColorScheme = (mood: ColorMood): ColorScheme => {
  const schemes = colorSchemes[mood];
  return schemes[Math.floor(Math.random() * schemes.length)];
};
