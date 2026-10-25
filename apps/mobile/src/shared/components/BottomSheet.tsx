import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef } from "react";
import { StyleSheet, Text, ViewStyle } from "react-native";
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal as GorhomBottomSheetModal,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import type { KEYBOARD_BEHAVIOR } from "@gorhom/bottom-sheet";
import { colors, spacing, typography } from "../../theme";

export interface BottomSheetHandle {
  present: () => void;
  dismiss: () => void;
  expand: () => void;
  snapToIndex: (index: number) => void;
}

interface BottomSheetProps {
  snapPoints?: (string | number)[];
  index?: number;
  title?: string;
  children: React.ReactNode;
  enablePanDownToClose?: boolean;
  keyboardBehavior?: keyof typeof KEYBOARD_BEHAVIOR;
  onDismiss?: () => void;
  contentPadding?: ViewStyle["padding"];
  contentContainerStyle?: ViewStyle;
}

export const BottomSheet = forwardRef<BottomSheetHandle, BottomSheetProps>(
  (
    {
      snapPoints,
      index = 0,
      title,
      children,
      enablePanDownToClose = true,
      keyboardBehavior = "interactive",
      onDismiss,
      contentPadding = spacing.xxl,
      contentContainerStyle,
    },
    ref,
  ) => {
    const modalRef = useRef<GorhomBottomSheetModal>(null);

    const points = useMemo(() => snapPoints ?? ["50%"], [snapPoints]);

    useImperativeHandle(
      ref,
      () => ({
        present: () => modalRef.current?.present(),
        dismiss: () => modalRef.current?.dismiss(),
        expand: () => modalRef.current?.expand(),
        snapToIndex: (snapIndex: number) => modalRef.current?.snapToIndex(snapIndex),
      }),
      [],
    );

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} pressBehavior="close" />
      ),
      [],
    );

    return (
      <GorhomBottomSheetModal
        ref={modalRef}
        index={index}
        snapPoints={points}
        enableDynamicSizing={false}
        enablePanDownToClose={enablePanDownToClose}
        backdropComponent={renderBackdrop}
        keyboardBehavior={keyboardBehavior}
        keyboardBlurBehavior="restore"
        android_keyboardInputMode="adjustResize"
        onDismiss={onDismiss}
        backgroundStyle={{ backgroundColor: colors.card }}
        handleIndicatorStyle={{ backgroundColor: colors.border }}
      >
        <BottomSheetScrollView
          style={styles.content}
          contentContainerStyle={[styles.contentContainer, { padding: contentPadding }, contentContainerStyle]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
        >
          {title ? <Text style={[typography.title3, styles.title]}>{title}</Text> : null}

          {children}
        </BottomSheetScrollView>
      </GorhomBottomSheetModal>
    );
  },
);

BottomSheet.displayName = "BottomSheet";

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  contentContainer: {},
  title: {
    marginBottom: spacing.md,
  },
});
