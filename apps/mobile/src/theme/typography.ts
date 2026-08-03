import { TextStyle } from 'react-native';
import { colors } from './colors';

type Weight = '400' | '500' | '600' | '700' | "800" | "900";

const base = (
    fontSize: number,
    fontWeight: Weight,
    lineHeight: number,
    color: string = colors.textPrimary
): TextStyle => ({ fontSize, fontWeight, lineHeight, color, letterSpacing: -0.2 });

export const typography = {
    logoTitle: base(48, '700', 56),
    largeTitle: base(32, '700', 40),
    title1: base(26, '700', 34),
    title2: base(22, '700', 28),
    title3: base(18, '600', 24),
    headline: base(16, '600', 22),
    body: base(15, '400', 22),
    bodyMedium: base(15, '500', 22),
    subhead: base(14, '500', 20, colors.textSecondary),
    footnote: base(13, '400', 18, colors.textSecondary),
    caption: base(10, '500', 16, colors.textSecondary),
    captionSmall: base(8, '600', 16, colors.textSecondary),
    amount: base(36, '700', 42),
    bodySmall: base(12, '900', 18, colors.textSecondary),
};
