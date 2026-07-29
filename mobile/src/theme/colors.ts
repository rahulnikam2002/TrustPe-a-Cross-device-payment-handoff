export const colors = {
    primary: '#2563EB',
    primaryDark: '#1D4ED8',
    primaryLight: '#EFF6FF',
    success: '#16A34A',
    successLight: '#F0FDF4',
    warning: '#F59E0B',
    warningLight: '#ffedcaac',
    danger: '#DC2626',
    dangerLight: '#FEF2F2',
    neutral: '#64748B',
    neutralLight: '#F1F5F9',
    background: '#F8FAFC',
    card: '#FFFFFF',
    border: '#E2E8F0',
    textPrimary: '#0F172A',
    textSecondary: '#64748B',
    textTertiary: '#94A3B8',
    white: '#fdfdff',
    black: '#000000',
    overlay: 'rgba(15, 23, 42, 0.5)',
} as const;

export type ColorKey = keyof typeof colors;
