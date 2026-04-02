import { StyleSheet, Text, View } from "react-native";

import { PRT, YOU } from "../constants";

export function HintStrip() {
  return (
    <View style={styles.strip}>
      <Text style={styles.text}>
        Tap <Text style={[styles.accent, { color: YOU.main }]}>your lane</Text> to add an event
      </Text>
      <Text style={styles.text}>
        Tap <Text style={[styles.accent, { color: PRT.main }]}>{PRT.name}'s lane</Text> to suggest a time
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: "#F5F1EC",
    borderBottomWidth: 1,
    borderBottomColor: "#EAE5DC",
    gap: 4,
  },
  text: {
    fontSize: 11,
    color: "#989189",
  },
  accent: {
    fontWeight: "600",
  },
});
