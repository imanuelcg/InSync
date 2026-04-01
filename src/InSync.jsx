import { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { EventCard } from "./features/insync/components/EventCard";
import { EventModal } from "./features/insync/components/EventModal";
import { InviteSheet } from "./features/insync/components/InviteSheet";
import { DAYS, END_H, LANE_W, MONTHS, PRT, SLOT_H, START_H, TIME_W, TOTAL_H, TOTAL_SLOTS, YOU } from "./features/insync/constants";
import { INITIAL_EVENTS, INITIAL_NOTIFICATIONS } from "./features/insync/data";
import { formatTime, getDayDate, getWeekStart, toY } from "./features/insync/utils";

function hourLabel(hour) {
  if (hour === 12) {
    return "12 PM";
  }

  return hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
}

export default function InSync() {
  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [modal, setModal] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [synced, setSynced] = useState(false);

  const today = new Date();
  const todayIndex = today.getDay() === 0 ? 6 : today.getDay() - 1;
  const isCurrentWeek = getWeekStart(today).getTime() === weekStart.getTime();
  const nowY = toY(today.getHours(), today.getMinutes());
  const hourSlots = Array.from({ length: END_H - START_H + 1 }, (_, index) => START_H + index);

  function dayDate(index) {
    return getDayDate(weekStart, index);
  }

  function weekLabel() {
    const weekEnd = dayDate(6);
    const startMonth = MONTHS[weekStart.getMonth()];
    const endMonth = MONTHS[weekEnd.getMonth()];
    return startMonth === endMonth ? `${startMonth} ${weekStart.getFullYear()}` : `${startMonth}–${endMonth} ${weekStart.getFullYear()}`;
  }

  function openLane(day, owner, locationY) {
    const slot = Math.max(0, Math.min(Math.floor(locationY / SLOT_H), TOTAL_SLOTS - 2));
    const startHour = START_H + Math.floor(slot / 2);
    const startMinute = slot % 2 === 0 ? 0 : 30;

    setModal({
      type: owner === "you" ? "add" : "suggest",
      day,
      sh: startHour,
      sm: startMinute,
      eh: startHour + 1,
      em: startMinute,
    });
  }

  function handleModalSubmit({ title, sh, sm, eh, em }) {
    const isSuggestion = modal.type === "suggest";
    const id = Date.now().toString();

    setEvents((current) => [
      ...current,
      { id, t: title, day: modal.day, sh, sm, eh, em, o: isSuggestion ? "prt" : "you", s: isSuggestion ? "sent" : "ok" },
    ]);

    if (isSuggestion) {
      setNotifications((current) => [
        ...current,
        { id: `n${id}`, eid: id, t: title, dl: DAYS[modal.day], start: formatTime(sh, sm), end: formatTime(eh, em) },
      ]);
    }

    setModal(null);
  }

  function acceptInvite(notification) {
    setEvents((current) => current.map((event) => (event.id === notification.eid ? { ...event, s: "ok" } : event)));
    setNotifications((current) => current.filter((item) => item.id !== notification.id));
    setShowNotifications(false);
  }

  function declineInvite(notification) {
    setEvents((current) => current.filter((event) => event.id !== notification.eid));
    setNotifications((current) => current.filter((item) => item.id !== notification.id));
    setShowNotifications(false);
  }

  function syncCalendar() {
    if (synced) {
      return;
    }

    const timestamp = Date.now();
    setEvents((current) => [
      ...current,
      { id: `sy${timestamp}a`, t: "Dentist", day: 1, sh: 8, sm: 0, eh: 9, em: 0, o: "you", s: "sync" },
      { id: `sy${timestamp}b`, t: "Haircut", day: 5, sh: 11, sm: 0, eh: 12, em: 0, o: "you", s: "sync" },
    ]);
    setSynced(true);
  }

  function stepWeek(direction) {
    const nextWeek = new Date(weekStart);
    nextWeek.setDate(nextWeek.getDate() + direction * 7);
    setWeekStart(nextWeek);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.screen}>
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
                onPress={syncCalendar}
              >
                <Text style={[styles.actionText, synced && { color: YOU.main }]}>{synced ? "✓ Synced" : "↻ Sync calendar"}</Text>
              </Pressable>
              <Pressable
                style={[styles.actionButton, notifications.length > 0 && { backgroundColor: YOU.bg, borderColor: `${YOU.main}40` }]}
                onPress={() => setShowNotifications(true)}
              >
                <Text style={[styles.actionText, notifications.length > 0 && { color: YOU.main }]}>
                  {notifications.length > 0 ? `${notifications.length} Invite${notifications.length > 1 ? "s" : ""}` : "🔔 Invites"}
                </Text>
              </Pressable>
            </View>

            <View style={styles.navRow}>
              <Pressable style={styles.chevronButton} onPress={() => stepWeek(-1)}>
                <Text style={styles.chevronText}>‹</Text>
              </Pressable>
              <Text style={styles.weekLabel}>{weekLabel()}</Text>
              <Pressable style={styles.chevronButton} onPress={() => stepWeek(1)}>
                <Text style={styles.chevronText}>›</Text>
              </Pressable>
              {!isCurrentWeek && (
                <Pressable style={styles.todayButton} onPress={() => setWeekStart(getWeekStart(new Date()))}>
                  <Text style={styles.todayText}>Today</Text>
                </Pressable>
              )}
            </View>
          </View>
        </View>

        <View style={styles.hintStrip}>
          <Text style={styles.hintText}>
            Tap <Text style={[styles.hintAccent, { color: YOU.main }]}>your lane</Text> to add an event
          </Text>
          <Text style={styles.hintText}>
            Tap <Text style={[styles.hintAccent, { color: PRT.main }]}>{PRT.name}'s lane</Text> to suggest a time
          </Text>
        </View>

        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View>
              <View style={[styles.daysHeader, { marginLeft: TIME_W }]}>
                {DAYS.map((day, index) => {
                  const date = dayDate(index);
                  const isToday = isCurrentWeek && index === todayIndex;

                  return (
                    <View key={day} style={styles.dayHeaderGroup}>
                      <View style={styles.dayHeaderTop}>
                        <Text style={[styles.dayHeaderText, isToday && { color: YOU.main }]}>
                          {day} {date.getDate()}
                        </Text>
                        {isToday && <View style={styles.todayDot} />}
                      </View>
                      <View style={styles.laneHeaderRow}>
                        <View style={[styles.laneHeader, styles.yourLaneHeader]}>
                          <Text style={[styles.laneHeaderText, { color: YOU.main }]}>You</Text>
                        </View>
                        <View style={[styles.laneHeader, styles.partnerLaneHeader]}>
                          <Text style={[styles.laneHeaderText, { color: PRT.main }]}>{PRT.name}</Text>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>

              <View style={styles.gridRow}>
                <View style={styles.timeColumn}>
                  {hourSlots.map((hour) => (
                    <Text key={hour} style={[styles.timeLabel, { top: toY(hour, 0) - 9 }]}>
                      {hourLabel(hour)}
                    </Text>
                  ))}
                </View>

                {DAYS.map((_, dayIndex) => {
                  const yourEvents = events.filter((event) => event.day === dayIndex && event.o === "you");
                  const partnerEvents = events.filter((event) => event.day === dayIndex && event.o === "prt");
                  const showNow = isCurrentWeek && dayIndex === todayIndex;

                  return (
                    <View key={dayIndex} style={styles.dayColumnGroup}>
                      <Pressable
                        style={[styles.lane, { backgroundColor: YOU.light, borderRightWidth: 1, borderRightColor: "#EAE5DC" }]}
                        onPress={({ nativeEvent }) => openLane(dayIndex, "you", nativeEvent.locationY)}
                      >
                        {hourSlots.map((hour) => (
                          <View key={hour} style={[styles.hourLine, { top: toY(hour, 0) }]} />
                        ))}
                        {hourSlots.slice(0, -1).map((hour) => (
                          <View key={`y-${hour}`} style={[styles.halfLine, { top: toY(hour, 30) }]} />
                        ))}
                        {showNow && <View style={[styles.nowLine, { top: nowY, borderTopColor: `${YOU.main}CC` }]} />}
                        {yourEvents.map((event) => (
                          <EventCard key={event.id} event={event} config={YOU} />
                        ))}
                      </Pressable>

                      <Pressable
                        style={[styles.lane, { backgroundColor: PRT.light }]}
                        onPress={({ nativeEvent }) => openLane(dayIndex, "prt", nativeEvent.locationY)}
                      >
                        {hourSlots.map((hour) => (
                          <View key={hour} style={[styles.hourLine, { top: toY(hour, 0) }]} />
                        ))}
                        {hourSlots.slice(0, -1).map((hour) => (
                          <View key={`p-${hour}`} style={[styles.halfLine, { top: toY(hour, 30) }]} />
                        ))}
                        {showNow && <View style={[styles.nowLine, { top: nowY, borderTopColor: `${PRT.main}CC` }]} />}
                        {partnerEvents.map((event) => (
                          <EventCard key={event.id} event={event} config={PRT} />
                        ))}
                      </Pressable>
                    </View>
                  );
                })}
              </View>
            </View>
          </ScrollView>
        </ScrollView>

        <InviteSheet
          notifications={notifications}
          visible={showNotifications}
          onAccept={acceptInvite}
          onClose={() => setShowNotifications(false)}
          onDecline={declineInvite}
        />
        {modal && <EventModal modal={modal} onClose={() => setModal(null)} onSubmit={handleModalSubmit} />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8F4",
  },
  screen: {
    flex: 1,
    backgroundColor: "#FAF8F4",
  },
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
  hintStrip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: "#F5F1EC",
    borderBottomWidth: 1,
    borderBottomColor: "#EAE5DC",
    gap: 4,
  },
  hintText: {
    fontSize: 11,
    color: "#989189",
  },
  hintAccent: {
    fontWeight: "600",
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingBottom: 24,
  },
  daysHeader: {
    flexDirection: "row",
  },
  dayHeaderGroup: {
    width: LANE_W * 2,
    borderLeftWidth: 1,
    borderLeftColor: "#EAE5DC",
  },
  dayHeaderTop: {
    alignItems: "center",
    paddingTop: 8,
    paddingBottom: 4,
  },
  dayHeaderText: {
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
  yourLaneHeader: {
    backgroundColor: `${YOU.bg}B3`,
    borderRightWidth: 1,
    borderRightColor: "#EAE5DC",
  },
  partnerLaneHeader: {
    backgroundColor: `${PRT.bg}B3`,
  },
  laneHeaderText: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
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
  dayColumnGroup: {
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
