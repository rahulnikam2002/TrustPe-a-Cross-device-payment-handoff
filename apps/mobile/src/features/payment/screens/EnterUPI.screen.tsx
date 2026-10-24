import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { ScreenHeader } from "../../../shared/components/ScreenHeader";
import { Button, Card, Input, SectionHeader } from "../../../shared/components";
import { Spacer } from "../../../shared/components/Spacer";
import { DividerWithText } from "../../../shared/components/DividerWithText";
import { SingleUserDetailItem } from "../../../shared/components/SingleUserDetailItem";
import { colors, spacing, typography } from "../../../theme";
import { useState } from "react";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";

interface RecentUPI {
  id: string;
  userName: string;
  upiId: string;
}

const RECENT_UPI_IDS: RecentUPI[] = [
  {
    id: "1",
    userName: "Rahul Nikam",
    upiId: "codewithrahulnikam@okhdfcbank",
  },
  {
    id: "2",
    userName: "Harish Choudhary",
    upiId: "harish@oksbi",
  },
  {
    id: "3",
    userName: "Siddhi Mahadik",
    upiId: "siddhi@okicici",
  },
  {
    id: "4",
    userName: "Amit Sharma",
    upiId: "amit.sharma@okaxis",
  },
  {
    id: "5",
    userName: "Priya Patil",
    upiId: "priya.patil@ybl",
  },
];

export const EnterUPIIDScreen = () => {
  const navigation = useNavigation();

  const [upiId, setUPIId] = useState("");

  const handleUPISelect = (upiId: string) => {
    console.log("Selected UPI ID:", upiId);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader
        onBackPress={() => navigation.goBack()}
        pageTitle="Enter UPI ID"
        needIconToRight
        rightIcon="information-circle-outline"
        onRightIconPress={() => {}}
      />

      <KeyboardAvoidingView style={styles.keyboardContainer} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Card>
            <Text style={styles.inputLabel}>Enter UPI ID</Text>

            <Spacer size={6} />

            <Input placeholder="name@bank or Phone number" icon="at-circle-sharp" onChangeText={(e) => setUPIId(e)} />

            <Spacer size={6} />

            <View style={styles.helperTextContainer}>
              <Ionicons name="shield-checkmark" size={12} color={colors.primary} />

              <Text style={styles.helperText}>We never expose your entered UPI IDs publicly</Text>
            </View>
          </Card>

          <Spacer size={20} />

          <DividerWithText text="OR" />

          <Spacer size={20} />

          <SectionHeader title="Recent UPI IDs" actionLabel="View all" onActionPress={() => {}} />

          <Card style={styles.recentCard}>
            {RECENT_UPI_IDS.map((item, index) => (
              <View
                key={item.id}
                style={[
                  styles.singleUserDetailContainer,
                  index === RECENT_UPI_IDS.length - 1 && styles.lastUserDetailContainer,
                ]}
              >
                <SingleUserDetailItem
                  userName={item.userName}
                  upiId={item.upiId}
                  onPress={() => handleUPISelect(item.upiId)}
                />
              </View>
            ))}
          </Card>

          <Spacer size={20} />

          <Button
            title="Send Request"
            onPress={() =>
              pressableClickWithVibration(() => navigation.navigate("PaymentDetails", { upiData: { upiId } }))
            }
            icon="chevron-forward"
            iconPosition="extreme-right"
            disabled={upiId.length === 0}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },

  inputLabel: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: "600",
  },

  helperTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  helperText: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  recentCard: {
    paddingHorizontal: 0,
  },

  singleUserDetailContainer: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  lastUserDetailContainer: {
    borderBottomWidth: 0,
  },
});
