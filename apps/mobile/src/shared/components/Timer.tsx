import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { colors, typography } from "../../theme";
import { Ionicons } from "@expo/vector-icons";

interface TimerProps {
  duration: number; // Duration in seconds
  onComplete: () => void;
}

/**
 * A countdown timer component that displays the remaining time in minutes and seconds.
 * @param duration The total duration of the timer in seconds.
 * @param onComplete A callback function that is called when the timer reaches zero.
 * @param param0
 * @returns
 */
export const Timer = ({ duration, onComplete }: TimerProps) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onComplete();
      return;
    }

    const timerId = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timerId);
  }, [timeLeft, onComplete]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  const isTimeRunningOut = timeLeft <= 10; // Change color when 5 seconds or less are left
  const isTimeOver = timeLeft <= 0; // Change color when time is over

  const colorMapping = {
    isTimeRunningOut: {
      backgroundColor: colors.warningLight,
      color: colors.warning,
    },
    isTimeOver: {
      backgroundColor: colors.dangerLight,
      color: colors.danger,
    },
    isTimeNormal: {
      backgroundColor: colors.primaryLight,
      color: colors.primary,
    },
  };

  const isTime = isTimeOver
    ? colorMapping.isTimeOver.color
    : isTimeRunningOut
      ? colorMapping.isTimeRunningOut.color
      : colorMapping.isTimeNormal.color;

  const isTimeBackground = isTimeOver
    ? colorMapping.isTimeOver.backgroundColor
    : isTimeRunningOut
      ? colorMapping.isTimeRunningOut.backgroundColor
      : colorMapping.isTimeNormal.backgroundColor;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isTimeBackground,
        },
      ]}
    >
      <Ionicons name="time-outline" color={isTime} size={13} />
      <Text
        style={{
          ...typography.caption,
          color: isTime,
          fontWeight: "600",
        }}
      >
        {formattedTime}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primaryLight,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 2,
    gap: 3,
  },
});
