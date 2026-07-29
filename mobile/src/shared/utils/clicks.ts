import * as Haptics from 'expo-haptics';

export const pressableClickWithVibration = (onPress: () => void) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
    onPress()
}