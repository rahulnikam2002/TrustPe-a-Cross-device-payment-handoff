import { StyleSheet, View } from "react-native";

import { Button, Input, SectionHeader, StatusChip } from "../../../shared/components";
import { Spacer } from "../../../shared/components/Spacer";

import { iconColors } from "../../../shared/utils/iconMapper";
import { colors, spacing } from "../../../theme";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";
import { ActionListItem } from "../../../shared/components/ActionListItem";

const QUICK_NOTES = [
  "Shopping",
  "Household expenses",
  "Medicine",
  "Food & Dining with Friends",
  "Paying Bills",
  "Trip",
];

interface PaymentNoteBottomSheetContentProps {
  paymentNote: string;
  onChangeNote: (note: string) => void;
  onSave: () => void;
}

export const PaymentNoteBottomSheetContent = ({
  paymentNote,
  onChangeNote,
  onSave,
}: PaymentNoteBottomSheetContentProps) => {
  return (
    <View>
      <ActionListItem
        icon="document-text-outline"
        title="Add Note"
        subtitle="Add a note to help your trusted device understand this payment"
        iconColor={iconColors("Courier").color}
        iconBackgroundColor={iconColors("Courier").backgroundColor}
      />

      <Spacer size={10} />

      <Input
        placeholder="E.g. Paying for Trip Contribution"
        multiline
        numberOfLines={5}
        textAlignVertical="top"
        bottomSheetInput
        value={paymentNote}
        onChangeText={onChangeNote}
      />

      <Spacer size={20} />

      <SectionHeader title="Quick Select" />

      <Spacer size={10} />

      <View style={styles.quickNotesContainer}>
        {QUICK_NOTES.map((note) => (
          <StatusChip
            key={note}
            status="Expired"
            showDot={false}
            customText={note}
            size="md"
            onPress={() => pressableClickWithVibration(() => onChangeNote(note))}
          />
        ))}
      </View>

      <Spacer size={20} />

      <Button
        title="Save Note"
        onPress={() => pressableClickWithVibration(onSave)}
        variant="primary"
        size="md"
        fullWidth
      />
    </View>
  );
};

const styles = StyleSheet.create({
  quickNotesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
});
