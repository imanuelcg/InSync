import { Pressable, StyleSheet, Text } from "react-native";

import { formatTime, toHeight, toY } from "../utils";

export function EventCard({ event, config }) {
  const top = toY(event.sh, event.sm);
  const height = toHeight(event.sh, event.sm, event.eh, event.em);
  const isPending = event.s === "ping" || event.s === "sent";
  const icon = event.s === "ping" ? "📩 " : event.s === "sent" ? "⏳ " : event.s === "sync" ? "↻ " : "";

  return (
    <Pressable
      style={[
        styles.card,
        {
          top: top + 1,
          height: height - 2,
          backgroundColor: isPending ? "rgba(255,255,255,0.92)" : config.bg,
          borderColor: `${config.main}${isPending ? "" : "55"}`,
          borderWidth: isPending ? 2 : 1,
          borderStyle: isPending ? "dashed" : "solid",
          shadowColor: event.s === "ping" ? config.main : "transparent",
        },
      ]}
    >
      <Text numberOfLines={1} style={[styles.title, { color: config.text }]}>
        {icon}
        {event.t}
      </Text>
      {height > 44 && <Text style={[styles.time, { color: `${config.main}99` }]}>{formatTime(event.sh, event.sm)}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    position: "absolute",
    left: 3,
    right: 3,
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 4,
    overflow: "hidden",
    justifyContent: "flex-start",
    zIndex: 10,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
  },
  title: {
    fontSize: 10,
    fontWeight: "600",
    lineHeight: 13,
  },
  time: {
    fontSize: 9,
    marginTop: 2,
  },
});
