import { Pressable, StyleSheet, Text, View } from "react-native";

import { PRT, YOU } from "../constants";
import { InviteSheet } from "./InviteSheet";

export function AppHeader({
  weekLabel,
  isCurrentWeek,
  synced,
  notifications,
  showNotifications,
  onPrevWeek,
  onNextWeek,
  onGoToday,
  onSyncCalendar,
  onToggleNotifications,
  onCloseNotifications,
  onAcceptInvite,
  onDeclineInvite,
}) {
  return (
    <View style={styles.header}>
      <View style={styles.brandBlock}>
        <Text style={styles.brand}>
          In<Text style={{ color: YOU.main }}>Sync</Text>
        </Text>
        <View style={styles.peopleRow}>
          <View style={[styles.personChip, { backgroundColor: YOU.bg, borderColor: `${YOU.main}28` }]}>
            <Text style={[styles.personChipText, { color: YOU.main }]}>You</Text>
          </View>
          <Text style={styles.plus}>+</Text>
          <View style={[styles.personChip, { backgroundColor: PRT.bg, borderColor: `${PRT.main}28` }]}>
            <Text style={[styles.personChipText, { color: PRT.main }]}>{PRT.name}</Text>
          </View>
        </View>
      </View>

      <View style={styles.headerActions}>
        <View style={styles.actionRow}>
          <Pressable
            style={[styles.actionButton, synced && { backgroundColor: YOU.bg, borderColor: `${YOU.main}40` }]}
            onPress={onSyncCalendar}
          >
            <Text style={[styles.actionText, synced && { color: YOU.main }]}>
              {synced ? "✓ Synced" : "↻ Sync calendar"}
            </Text>
          </Pressable>
          <Pressable
            style={[styles.actionButton, notifications.length > 0 && { backgroundColor: YOU.bg, borderColor: `${YOU.main}40` }]}
            onPress={onToggleNotifications}
          >
            <Text style={[styles.actionText, notifications.length > 0 && { color: YOU.main }]}>
              {notifications.length > 0 ? `${notifications.length} Invite${notifications.length > 1 ? "s" : ""}` : "🔔 Invites"}
            </Text>
          </Pressable>
        </View>

        <View style={styles.navRow}>
          <Pressable style={styles.chevronButton} onPress={onPrevWeek}>
            <Text style={styles.chevronText}>‹</Text>
          </Pressable>
          <Text style={styles.weekLabel}>{weekLabel}</Text>
          <Pressable style={styles.chevronButton} onPress={onNextWeek}>
            <Text style={styles.chevronText}>›</Text>
          </Pressable>
          {!isCurrentWeek && (
            <Pressable style={styles.todayButton} onPress={onGoToday}>
              <Text style={styles.todayText}>Today</Text>
            </Pressable>
          )}
        </View>
      </View>

      <InviteSheet
        notifications={notifications}
        visible={showNotifications}
        onAccept={onAcceptInvite}
        onDecline={onDeclineInvite}
        onClose={onCloseNotifications}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    gap: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#EAE5DC",
  },
  brandBlock: {
    gap: 10,
  },
  brand: {
    fontSize: 30,
    color: "#18130F",
    fontWeight: "700",
    fontFamily: "Georgia",
  },
  peopleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  personChip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  personChipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  plus: {
    color: "#C7C2BA",
    fontSize: 13,
  },
  headerActions: {
    gap: 10,
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    flex: 1,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#E0DCD4",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  actionText: {
    color: "#666",
    fontSize: 13,
    fontWeight: "600",
  },
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  chevronButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E0DCD4",
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  chevronText: {
    fontSize: 18,
    color: "#666",
    fontWeight: "600",
  },
  weekLabel: {
    flex: 1,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
  },
  todayButton: {
    backgroundColor: YOU.main,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  todayText: {
    color: "white",
    fontSize: 13,
    fontWeight: "600",
  },
});
