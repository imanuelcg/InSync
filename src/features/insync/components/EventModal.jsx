import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { DAYS_FULL, END_H, PRT, START_H, YOU } from "../constants";

function cycleHour(value) {
  return value >= END_H ? START_H : value + 1;
}

function toggleMinute(value) {
  return value === 0 ? 30 : 0;
}

function displayHour(value) {
  if (value === 0) {
    return "12am";
  }

  if (value === 12) {
    return "12pm";
  }

  return `${value > 12 ? value - 12 : value}${value >= 12 ? "pm" : "am"}`;
}

export function EventModal({ modal, onClose, onSubmit }) {
  const isSuggestion = modal.type === "suggest";
  const config = isSuggestion ? PRT : YOU;
  const [title, setTitle] = useState("");
  const [startHour, setStartHour] = useState(modal.sh);
  const [startMinute, setStartMinute] = useState(modal.sm);
  const [endHour, setEndHour] = useState(modal.eh);
  const [endMinute, setEndMinute] = useState(modal.em);
  const canSubmit = title.trim().length > 0;

  function handleSubmit() {
    if (!canSubmit) {
      return;
    }

    onSubmit({
      title: title.trim(),
      sh: startHour,
      sm: startMinute,
      eh: endHour,
      em: endMinute,
    });
  }

  return (
    <Modal animationType="fade" transparent visible onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.modal} onPress={() => {}}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.title}>{isSuggestion ? `Invite ${PRT.name}` : "Add event"}</Text>
              <Text style={styles.day}>{DAYS_FULL[modal.day]}</Text>
            </View>
            <View style={[styles.iconBubble, { backgroundColor: config.bg }]}>
              <Text style={styles.icon}>{isSuggestion ? "✉" : "+"}</Text>
            </View>
          </View>

          {isSuggestion && (
            <View style={styles.notice}>
              <Text style={styles.noticeEmoji}>💌</Text>
              <Text style={styles.noticeText}>{PRT.name} receives a pending invite to accept or decline</Text>
            </View>
          )}

          <Text style={styles.label}>Title</Text>
          <TextInput
            autoFocus
            value={title}
            onChangeText={setTitle}
            placeholder={isSuggestion ? "e.g. Dinner together?" : "e.g. Team standup"}
            placeholderTextColor="#A9A39A"
            style={styles.input}
          />

          <View style={styles.timeRow}>
            {[
              { label: "Start", hour: startHour, setHour: setStartHour, minute: startMinute, setMinute: setStartMinute },
              { label: "End", hour: endHour, setHour: setEndHour, minute: endMinute, setMinute: setEndMinute },
            ].map(({ label, hour, setHour, minute, setMinute }) => (
              <View key={label} style={styles.timeBlock}>
                <Text style={styles.label}>{label}</Text>
                <View style={styles.pickerRow}>
                  <Pressable style={styles.pickerChip} onPress={() => setHour((current) => cycleHour(current))}>
                    <Text style={styles.pickerText}>{displayHour(hour)}</Text>
                  </Pressable>
                  <Pressable style={styles.minuteChip} onPress={() => setMinute((current) => toggleMinute(current))}>
                    <Text style={styles.pickerText}>{minute === 0 ? ":00" : ":30"}</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.actionRow}>
            <Pressable style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[styles.submitButton, { backgroundColor: canSubmit ? config.main : "#DDD" }]}
              onPress={handleSubmit}
              disabled={!canSubmit}
            >
              <Text style={styles.submitText}>{isSuggestion ? "Send invite" : "Add event"}</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(10, 5, 0, 0.42)",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  modal: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 24,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#18130F",
    fontFamily: "Georgia",
  },
  day: {
    marginTop: 4,
    fontSize: 12,
    color: "#9F978C",
  },
  iconBubble: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 16,
    color: "#18130F",
  },
  notice: {
    flexDirection: "row",
    gap: 6,
    backgroundColor: "#FFFBEB",
    borderWidth: 1,
    borderColor: "#F0D878",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 14,
  },
  noticeEmoji: {
    fontSize: 14,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    color: "#7A6010",
    lineHeight: 16,
  },
  label: {
    fontSize: 10,
    fontWeight: "600",
    color: "#9F978C",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#DDD8CE",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 15,
    color: "#18130F",
    marginBottom: 14,
  },
  timeRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  timeBlock: {
    flex: 1,
  },
  pickerRow: {
    flexDirection: "row",
    gap: 6,
  },
  pickerChip: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#DDD8CE",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  minuteChip: {
    width: 58,
    borderWidth: 1,
    borderColor: "#DDD8CE",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  pickerText: {
    fontSize: 14,
    color: "#18130F",
    fontWeight: "500",
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
  },
  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E0DDD6",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  cancelText: {
    color: "#8E867C",
    fontSize: 14,
    fontWeight: "500",
  },
  submitButton: {
    flex: 2,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  submitText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
});
