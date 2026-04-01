import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { PRT, YOU } from "../constants";

export function InviteSheet({ notifications, visible, onAccept, onClose, onDecline }) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.heading}>Pending invites</Text>
          {notifications.length === 0 ? (
            <Text style={styles.empty}>No pending invites</Text>
          ) : (
            notifications.map((notification) => (
              <View key={notification.id} style={styles.card}>
                <Text style={styles.title}>{notification.t}</Text>
                <Text style={styles.meta}>
                  {notification.dl} · {notification.start}–{notification.end} · from {PRT.name}
                </Text>
                <View style={styles.row}>
                  <Pressable style={[styles.action, styles.primary]} onPress={() => onAccept(notification)}>
                    <Text style={styles.primaryText}>Accept</Text>
                  </Pressable>
                  <Pressable style={[styles.action, styles.secondary]} onPress={() => onDecline(notification)}>
                    <Text style={styles.secondaryText}>Decline</Text>
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(10, 5, 0, 0.35)",
    justifyContent: "flex-end",
    padding: 16,
  },
  sheet: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 16,
    maxHeight: "70%",
  },
  heading: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.8,
    color: "#999",
    textTransform: "uppercase",
    marginBottom: 12,
  },
  empty: {
    fontSize: 14,
    color: "#AAA",
    textAlign: "center",
    paddingVertical: 20,
  },
  card: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#F0E8DE",
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#18130F",
    marginBottom: 4,
  },
  meta: {
    fontSize: 12,
    color: "#8C867C",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    gap: 8,
  },
  action: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  primary: {
    backgroundColor: YOU.main,
  },
  primaryText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  secondary: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#E0DCD4",
  },
  secondaryText: {
    color: "#7B756B",
    fontSize: 14,
    fontWeight: "500",
  },
});
