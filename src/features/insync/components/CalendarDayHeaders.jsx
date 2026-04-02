import { StyleSheet, Text, View } from "react-native";

import { DAYS, LANE_W, PRT, TIME_W, YOU } from "../constants";
import { getDayDate } from "../utils";

export function CalendarDayHeaders({ weekStart, todayIndex, isCurrentWeek }) {
  return (
    <View style={[styles.row, { marginLeft: TIME_W }]}>
      {DAYS.map((day, index) => {
        const date = getDayDate(weekStart, index);
        const isToday = isCurrentWeek && index === todayIndex;

        return (
          <View key={day} style={styles.group}>
            <View style={styles.top}>
              <Text style={[styles.dayText, isToday && { color: YOU.main }]}>
                {day} {date.getDate()}
              </Text>
              {isToday && <View style={styles.todayDot} />}
            </View>
            <View style={styles.laneHeaderRow}>
              <View style={[styles.laneHeader, styles.yourLane]}>
                <Text style={[styles.laneLabel, { color: YOU.main }]}>You</Text>
              </View>
              <View style={[styles.laneHeader, styles.partnerLane]}>
                <Text style={[styles.laneLabel, { color: PRT.main }]}>{PRT.name}</Text>
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#EAE5DC",
  },
  group: {
    width: LANE_W * 2,
    borderLeftWidth: 1,
    borderLeftColor: "#EAE5DC",
  },
  top: {
    alignItems: "center",
    paddingTop: 8,
    paddingBottom: 4,
  },
  dayText: {
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.7,
    color: "#C0BCB5",
    textTransform: "uppercase",
  },
  todayDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: YOU.main,
    marginTop: 3,
  },
  laneHeaderRow: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#EAE5DC",
  },
  laneHeader: {
    width: LANE_W,
    paddingVertical: 4,
    alignItems: "center",
  },
  yourLane: {
    backgroundColor: `${YOU.bg}B3`,
    borderRightWidth: 1,
    borderRightColor: "#EAE5DC",
  },
  partnerLane: {
    backgroundColor: `${PRT.bg}B3`,
  },
  laneLabel: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
});
