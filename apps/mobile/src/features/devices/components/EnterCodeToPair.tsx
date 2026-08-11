import { StyleSheet, Text, View } from "react-native";

export const EnterCodeToPair = () => {
  return (
    <View style={styles.scene}>
      <Text>Enter code to Pair</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  scene: {
    flex: 1,
  },
});
