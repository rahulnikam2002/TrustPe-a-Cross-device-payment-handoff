import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, typography } from "../../theme";

type DividerWithTextProps = {
  text?: string;
  lineColor?: string;
  textColor?: string;
  lineThickness?: number;
  horizontalMargin?: number;
};

export const DividerWithText = ({
  text = "or continue with",
  lineColor = colors.border,
  textColor = colors.textSecondary,
  lineThickness = StyleSheet.hairlineWidth,
  horizontalMargin = 12,
}: DividerWithTextProps) => {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.line,
          {
            backgroundColor: lineColor,
            height: lineThickness,
            marginRight: horizontalMargin,
          },
        ]}
      />

      <Text
        style={[
          typography.caption,
          {
            color: textColor,
          },
        ]}
      >
        {text}
      </Text>

      <View
        style={[
          styles.line,
          {
            backgroundColor: lineColor,
            height: lineThickness,
            marginLeft: horizontalMargin,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  line: {
    flex: 1,
  },
});
