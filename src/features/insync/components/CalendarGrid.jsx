import { Pressable, StyleSheet, Text, View } from "react-native";

import { DAYS, END_H, LANE_W, PRT, START_H, TIME_W, TOTAL_H, YOU } from "../constants";
import { toY } from "../utils";
import { EventCard } from "./EventCard";

const hourSlots = Array.from({ length: END_H - START_H + 1 }, (_, i) => START_H + i);

function hourLabel(hour) {
  if (hour === 12) return "12 PM";
  return hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
}

function GridLines() {
  return (
    <>
      {hourSlots.map((hour) => (
        <View key={hour} style={[styles.hourLine, { top: toY(hour, 0) }]} />
      ))}
    </>
  );
}

function HalfLines({ prefix }) {
  return (
    <>
      {hourSlots.slice(0, -1).map((hour) => (
        <View key={`${prefix}${hour}`} style={[styles.halfLine, { top: toY(hour, 30) }]} />
      ))}
    </>
  );
}

export function CalendarGrid({ events, isCurrentWeek, todayIndex, nowY, onLanePress }) {
  return (
    <View style={styles.gridRow}>
      <View style={styles.timeColumn}>
        {hourSlots.map((hour) => (
          <Text key={hour} style={[styles.timeLabel, { top: toY(hour, 0) - 9 }]}>
            {hourLabel(hour)}
          </Text>
        ))}
      </View>

      {DAYS.map((_, dayIndex) => {
        const yourEvents = events.filter((e) => e.day === dayIndex && e.o === "you");
        const partnerEvents = events.filter((e) => e.day === dayIndex && e.o === "prt");
        const showNow = isCurrentWeek && dayIndex === todayIndex;

        return (
          <View key={dayIndex} style={styles.dayGroup}>
            <Pressable
              style={[styles.lane, { backgroundColor: YOU.light, borderRightWidth: 1, borderRightColor: "#EAE5DC" }]}
              onPress={({ nativeEvent }) => onLanePress(dayIndex, "you", nativeEvent.locationY)}
            >
              <GridLines />
              <HalfLines prefix="y" />
              {showNow && <View style={[styles.nowLine, { top: nowY, borderTopColor: `${YOU.main}CC` }]} />}
              {yourEvents.map((event) => (
                <EventCard key={event.id} event={event} config={YOU} />
              ))}
            </Pressable>

            <Pressable
              style={[styles.lane, { backgroundColor: PRT.light }]}
              onPress={({ nativeEvent }) => onLanePress(dayIndex, "prt", nativeEvent.locationY)}
            >
              <GridLines />
              <HalfLines prefix="p" />
              {showNow && <View style={[styles.nowLine, { top: nowY, borderTopColor: `${PRT.main}CC` }]} />}
              {partnerEvents.map((event) => (
                <EventCard key={event.id} event={event} config={PRT} />
              ))}
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  gridRow: {
    flexDirection: "row",
  },
  timeColumn: {
    width: TIME_W,
    height: TOTAL_H,
    position: "relative",
  },
  timeLabel: {
    position: "absolute",
    right: 8,
    fontSize: 10,
    color: "#C8C4BC",
    fontWeight: "600",
  },
  dayGroup: {
    flexDirection: "row",
    width: LANE_W * 2,
    borderLeftWidth: 1,
    borderLeftColor: "#EAE5DC",
  },
  lane: {
    width: LANE_W,
    height: TOTAL_H,
    position: "relative",
  },
  hourLine: {
    position: "absolute",
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: "#EAE5DC",
  },
  halfLine: {
    position: "absolute",
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: "#F2EEE8",
  },
  nowLine: {
    position: "absolute",
    left: 0,
    right: 0,
    borderTopWidth: 1.5,
    zIndex: 20,
  },
});
