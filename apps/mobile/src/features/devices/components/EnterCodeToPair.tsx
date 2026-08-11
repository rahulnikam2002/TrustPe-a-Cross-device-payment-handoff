import { StyleSheet, Text, TextInput, View } from "react-native";
import { useRef, useState } from "react";
import { colors, typography } from "../../../theme";
import { Spacer } from "../../../shared/components/Spacer";
import { Input } from "../../../shared/components";

export const EnterCodeToPair = () => {
  const [pairingCode, setPairingCode] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const onPairingCodeChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    setPairingCode((prev) => {
      const newCode = [...prev];
      newCode[index] = digit;
      return newCode;
    });

    // When current input is cleared,
    // move back to the previous input.
    if (!digit && index > 0) {
      inputRefs.current[index - 1]?.focus();
      return;
    }

    // When a digit is entered,
    // move to the next input.
    if (digit && index < 5) {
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
              const digit = text.replace(/\D/g, "").slice(-1);
              onPairingCodeChange(index, digit);
            }}
            onKeyPress={(event) => handleKeyPress(event, index)}
            keyboardType="numeric"
            maxLength={1}
            placeholder="-"
            fullWidth={false}
            width={45}
            style={styles.codeInput}
          />
        ))}
      </View>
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
