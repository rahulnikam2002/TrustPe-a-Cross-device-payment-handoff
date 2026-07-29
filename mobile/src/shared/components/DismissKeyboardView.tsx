import React from 'react';
import { Keyboard, StyleProp, TouchableWithoutFeedback, View, ViewStyle } from 'react-native';

interface DismissKeyboardViewProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
}

/**
 * Wraps its children so that tapping anywhere outside of an active
 * text input (or another touchable) dismisses the open keyboard.
 * Nested touchables (buttons, inputs, list items) still receive their
 * own taps as normal since React Native resolves touches to the
 * deepest responder first.
 */
export function DismissKeyboardView({ children, style }: DismissKeyboardViewProps) {
    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <View style={[{ flex: 1 }, style]}>{children}</View>
        </TouchableWithoutFeedback>
    );
}
