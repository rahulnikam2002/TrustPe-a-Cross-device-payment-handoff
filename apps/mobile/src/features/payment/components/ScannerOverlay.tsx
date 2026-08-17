import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import Svg, { Defs, Mask, Rect } from "react-native-svg";
import { colors } from "../../../theme";

type ScannerOverlayProps = {
  size?: number;
};

const DEFAULT_CORNER_LENGTH = 52;
const DEFAULT_CORNER_RADIUS = 38;
const DEFAULT_CORNER_WIDTH = 6;
const DEFAULT_OVERLAY_OPACITY = 0.62;

export function ScannerOverlay({ size = 330 }: ScannerOverlayProps) {
  const { width, height } = useWindowDimensions();

  const scanSize = Math.min(size, width - 72);

  const left = (width - scanSize) / 2;
  const top = 145;

  const right = left + scanSize;
  const bottom = top + scanSize;

  const cornerLength = DEFAULT_CORNER_LENGTH;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* 
        Dark camera overlay.
        The center of the scanner is cut out using the mask,
        so the original camera remains fully visible there.
      */}
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        <Defs>
          <Mask id="scannerMask">
            {/* Everything is visible initially */}
            <Rect x={0} y={0} width={width} height={height} fill="white" />

            {/* Black area becomes transparent */}
            <Rect x={left} y={top} width={scanSize} height={scanSize} rx={DEFAULT_CORNER_RADIUS} fill="black" />
          </Mask>
        </Defs>

        <Rect
          x={0}
          y={0}
          width={width}
          height={height}
          fill={`rgba(0, 0, 0, ${DEFAULT_OVERLAY_OPACITY})`}
          mask="url(#scannerMask)"
        />
      </Svg>

      {/* Top-left */}
      <View
        style={[
          styles.corner,
          styles.topLeft,
          {
            left,
            top,
            width: cornerLength,
            height: cornerLength,
          },
        ]}
      />

      {/* Top-right */}
      <View
        style={[
          styles.corner,
          styles.topRight,
          {
            right: width - right,
            top,
            width: cornerLength,
            height: cornerLength,
          },
        ]}
      />

      {/* Bottom-left */}
      <View
        style={[
          styles.corner,
          styles.bottomLeft,
          {
            left,
            top: bottom - cornerLength,
            width: cornerLength,
            height: cornerLength,
          },
        ]}
      />

      {/* Bottom-right */}
      <View
        style={[
          styles.corner,
          styles.bottomRight,
          {
            right: width - right,
            top: bottom - cornerLength,
            width: cornerLength,
            height: cornerLength,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  corner: {
    position: "absolute",
    borderWidth: 0,
  },

  topLeft: {
    borderTopWidth: DEFAULT_CORNER_WIDTH,
    borderLeftWidth: DEFAULT_CORNER_WIDTH,
    borderTopLeftRadius: DEFAULT_CORNER_RADIUS,
    borderColor: colors.white,
  },

  topRight: {
    borderTopWidth: DEFAULT_CORNER_WIDTH,
    borderRightWidth: DEFAULT_CORNER_WIDTH,
    borderTopRightRadius: DEFAULT_CORNER_RADIUS,
    borderColor: colors.white,
  },

  bottomLeft: {
    borderBottomWidth: DEFAULT_CORNER_WIDTH,
    borderLeftWidth: DEFAULT_CORNER_WIDTH,
    borderBottomLeftRadius: DEFAULT_CORNER_RADIUS,
    borderColor: colors.white,
  },

  bottomRight: {
    borderBottomWidth: DEFAULT_CORNER_WIDTH,
    borderRightWidth: DEFAULT_CORNER_WIDTH,
    borderBottomRightRadius: DEFAULT_CORNER_RADIUS,
    borderColor: colors.white,
  },
});
