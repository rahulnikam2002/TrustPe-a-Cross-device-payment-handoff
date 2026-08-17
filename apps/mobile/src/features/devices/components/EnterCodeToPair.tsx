import { StyleSheet, Text, TextInput, View } from "react-native";
import { useMemo, useRef, useState } from "react";

import { DevicePairRelationship } from "@trustpe/types";

import { colors, typography } from "../../../theme";
import { Spacer } from "../../../shared/components/Spacer";
import { Button, Input } from "../../../shared/components";
import { formatString } from "../../../shared/utils/formatters";
import { Select } from "../../../shared/components/Select";

const getRelationshipOptions = () => {
  return Object.values(DevicePairRelationship).map((item) => ({
    label: formatString(item),
    value: item,
  }));
};

export const EnterCodeToPair = ({
  onDevicePairing,
  isPairingInProgess,
}: {
  onDevicePairing: (pairCode: string, relationShip: DevicePairRelationship) => void;
  isPairingInProgess: boolean;
}) => {
  const [pairingCode, setPairingCode] = useState(["", "", "", "", "", ""]);

  const [selectedRelationship, setSelectedRelationship] = useState<DevicePairRelationship | undefined>(undefined);

  const inputRefs = useRef<Array<TextInput | null>>([]);

  const relationshipOptions = useMemo(() => getRelationshipOptions(), []);

  const onPairingCodeChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    setPairingCode((previous) => {
      const newCode = [...previous];
      newCode[index] = digit;
      return newCode;
    });

    if (!digit && index > 0) {
      inputRefs.current[index - 1]?.focus();
      return;
    }

    if (digit && index < pairingCode.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (event: any, index: number) => {
    if (event.nativeEvent.key === "Backspace" && !pairingCode[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.scene}>
      <Text style={styles.title}>Enter pairing code manually</Text>

      <Text style={typography.caption}>Use the 6 digit code shown on your's Primary device</Text>

      <Spacer size={10} />

      <View style={styles.codeContainer}>
        {pairingCode.map((value, index) => (
          <Input
            key={index}
            ref={(ref) => {
              inputRefs.current[index] = ref;
            }}
            value={value}
            onChangeText={(text) => {
              onPairingCodeChange(index, text);
            }}
            onKeyPress={(event) => {
              handleKeyPress(event, index);
            }}
            keyboardType="number-pad"
            maxLength={1}
            placeholder="-"
            fullWidth={false}
            width={45}
            style={styles.codeInput}
          />
        ))}
      </View>

      <Spacer size={20} />

      <Text style={styles.title}>Select the Relationship of the Primary device to your account.</Text>

      <Spacer size={10} />

      <Select<DevicePairRelationship>
        placeholder="Relationship"
        options={relationshipOptions}
        value={selectedRelationship}
        onChange={setSelectedRelationship}
      />

      <Spacer size={20} />

      <Button
        variant="primary"
        onPress={() => onDevicePairing(pairingCode.join(""), selectedRelationship!)}
        title="Pair Device"
        icon="arrow-forward"
        iconPosition="extreme-right"
        loading={isPairingInProgess}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  scene: {
    flex: 1,
    padding: 16,
  },

  title: {
    ...typography.bodySmall,
    fontWeight: "600",
    color: colors.textPrimary,
  },

  codeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },

  codeInput: {
    textAlign: "center",
  },
});
