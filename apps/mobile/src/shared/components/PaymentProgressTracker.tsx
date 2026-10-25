import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../../theme";

export type PaymentProgressStep = {
  id: string;
  title: string;
  description?: string;
  completedLabel?: string;
};

type PaymentProgressTrackerProps = {
  currentStep: number;
  steps?: PaymentProgressStep[];
  completedSteps?: number[];
  compact?: boolean;
};

const DEFAULT_STEPS: PaymentProgressStep[] = [
  {
    id: "request",
    title: "Request Sent",
    description: "Your payment request has been sent.",
    completedLabel: "Request sent",
  },
  {
    id: "approval",
    title: "Waiting for Approval",
    description: "We’ll notify you once there’s an update.",
    completedLabel: "Approved",
  },
  {
    id: "payment",
    title: "Payment in Progress",
    description: "After approval, you’ll complete the payment in your UPI app.",
    completedLabel: "Payment completed",
  },
];

const INACTIVE_COLOR = colors.textTertiary;
const INACTIVE_LINE_COLOR = colors.border;
const DESCRIPTION_COLOR = colors.textTertiary;

export const PaymentProgressTracker = ({
  currentStep,
  steps = DEFAULT_STEPS,
  completedSteps = [],
  compact = false,
}: PaymentProgressTrackerProps) => {
  const isCompleted = (index: number) => index < currentStep || completedSteps.includes(index);

  const isActive = (index: number) => index === currentStep && !completedSteps.includes(index);

  return (
    <View style={[styles.container, compact && styles.compactContainer]}>
      <View style={styles.stepsRow}>
        {steps.map((step, index) => {
          const completed = isCompleted(index);
          const active = isActive(index);
          const upcoming = !completed && !active;

          return (
            <View key={step.id} style={styles.step}>
              {/* Connector between steps */}
              {index < steps.length - 1 && <View style={[styles.connector, completed && styles.completedConnector]} />}

              {/* Status indicator */}
              <View
                style={[
                  styles.circle,
                  completed && styles.completedCircle,
                  active && styles.activeCircle,
                  upcoming && styles.upcomingCircle,
                  index === 0 && styles.firstCircle,
                  index === 1 && styles.secondCircle,
                  index === 2 && styles.thirdCircle,
                ]}
              >
                {completed ? (
                  <Ionicons name="checkmark" size={20} color={colors.white} />
                ) : active ? (
                  <Ionicons name="ellipsis-horizontal" size={20} color={colors.primary} />
                ) : (
                  <Ionicons name="checkmark" size={20} color={INACTIVE_COLOR} />
                )}
              </View>

              {/* Step information */}
              <Text style={[styles.title, upcoming && styles.upcomingTitle]}>{step.title}</Text>

              {step.description ? (
                <Text style={[styles.description, compact && styles.compactDescription]}>
                  {completed && step.completedLabel ? step.completedLabel : step.description}
                </Text>
              ) : null}
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: spacing.md,
  },
  compactContainer: {
    paddingVertical: spacing.sm,
  },
  stepsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  step: {
    flex: 1,
    alignItems: "center",
    position: "relative",
  },
  circle: {
    width: 35,
    height: 35,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    zIndex: 1,
    backgroundColor: colors.white,
  },
  completedCircle: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  activeCircle: {
    borderColor: colors.primary,
    backgroundColor: colors.white,
  },
  upcomingCircle: {
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  connector: {
    position: "absolute",
    height: 1.5,
    backgroundColor: INACTIVE_LINE_COLOR,
    left: "50%",
    right: "-50%",
    top: 18,
    zIndex: 0,
  },
  completedConnector: {
    backgroundColor: colors.primary,
  },
  title: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: "600",
    textAlign: "center",
    marginTop: spacing.sm,
    paddingHorizontal: 2,
  },
  upcomingTitle: {
    color: colors.textSecondary,
  },
  description: {
    ...typography.caption,
    color: DESCRIPTION_COLOR,
    textAlign: "center",
    marginTop: spacing.xs,
    paddingHorizontal: 3,
    lineHeight: 19,
  },
  compactDescription: {
    fontSize: 11,
    lineHeight: 15,
  },
  firstCircle: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  secondCircle: {
    backgroundColor: colors.warning,
    borderColor: colors.warning,
  },
  thirdCircle: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
});
