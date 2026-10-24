export const colors = {
    primary: '#2563EB',
    primaryDark: '#1D4ED8',
    primaryLight: '#eff6ffa3',
    primaryBg: '#e4efff7c',
    primaryBgLight: '#e3efff',
    success: '#16A34A',
    successLight: '#F0FDF4',
    successBg: '#ddf9e5b1',
    warning: '#F59E0B',
    warningLight: '#ffedcaac',
    purple: '#7C3AED',
    purpleLight: '#f1eefd',
    danger: '#DC2626',
    dangerBg: '#fbe7e7bb',
    dangerLight: '#FEF2F2',
    neutral: '#64748B',
    neutralLight: '#F1F5F9',
    background: '#F8FAFC',
    card: '#FFFFFF',
    border: '#E2E8F0',
    textPrimary: '#0F172A',
    textSecondary: '#64748B',
    textTertiary: '#94A3B8',
    white: '#ffffff',
    black: '#000000',
    overlay: 'rgba(15, 23, 42, 0.5)',
    actionPrimary: "#2563EB",

    // Category Colors
    grocery: '#22C55E',
    groceryBg: '#ECFDF3',

    fuel: '#EF4444',
    fuelBg: '#FEF2F2',

    restaurant: '#F59E0B',
    restaurantBg: '#FFF7E8',

    healthcare: '#06B6D4',
    healthcareBg: '#ECFEFF',

    education: '#3B82F6',
    educationBg: '#EFF6FF',

    entertainment: '#A855F7',
    entertainmentBg: '#F5F3FF',

    onlineShopping: '#6366F1',
    onlineShoppingBg: '#EEF2FF',

    travel: '#0EA5E9',
    travelBg: '#F0F9FF',

    retail: '#F59E0B',
    retailBg: '#FFF8EB',

    utilities: '#64748B',
    utilitiesBg: '#F8FAFC',

    transport: '#FB923C',
    transportBg: '#FFF7ED',

    banking: '#2563EB',
    bankingBg: '#EFF6FF',

    business: '#4F46E5',
    businessBg: '#EEF2FF',

    mobileRecharge: '#8B5CF6',
    mobileRechargeBg: '#F5F3FF',

    finance: '#0F766E',
    financeBg: '#ECFDF5',

    shoppingMall: '#EC4899',
    shoppingMallBg: '#FDF2F8',

    homeServices: '#14B8A6',
    homeServicesBg: '#F0FDFA',

    courier: '#F97316',
    courierBg: '#FFF7ED',

    bills: '#475569',
    billsBg: '#F8FAFC',

    others: '#6B7280',
    othersBg: '#F3F4F6',
} as const;

export type ColorKey = keyof typeof colors;