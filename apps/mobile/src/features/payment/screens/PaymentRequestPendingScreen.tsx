import { ScrollView, StyleSheet, View } from "react-native";
import { ScreenHeader } from "../../../shared/components/ScreenHeader";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { spacing } from "../../../theme";

export const PaymentRequestPendingScreen = () => {
  const navigation = useNavigation();
  return (
    <View>
      <ScreenHeader
        pageTitle="Payment Details"
        onBackPress={() => pressableClickWithVibration(() => navigation.goBack())}
      />
      <ScrollView>
        <View style={styles.scrollContent}></View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
});
