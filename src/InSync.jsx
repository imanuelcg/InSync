import { SafeAreaView, ScrollView, StatusBar, StyleSheet, View } from "react-native";

import { AppHeader } from "./features/insync/components/AppHeader";
import { CalendarDayHeaders } from "./features/insync/components/CalendarDayHeaders";
import { CalendarGrid } from "./features/insync/components/CalendarGrid";
import { EventModal } from "./features/insync/components/EventModal";
import { HintStrip } from "./features/insync/components/HintStrip";
import { useCalendarState } from "./features/insync/hooks/useCalendarState";

export default function InSync() {
  const state = useCalendarState();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <AppHeader
        weekLabel={state.weekLabel}
        isCurrentWeek={state.isCurrentWeek}
        synced={state.synced}
        notifications={state.notifications}
        showNotifications={state.showNotifications}
        onPrevWeek={state.goToPrevWeek}
        onNextWeek={state.goToNextWeek}
        onGoToday={state.goToToday}
        onSyncCalendar={state.syncCalendar}
        onToggleNotifications={state.toggleNotifications}
        onCloseNotifications={state.closeNotifications}
        onAcceptInvite={state.acceptInvite}
        onDeclineInvite={state.declineInvite}
      />
      <HintStrip />
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View>
            <CalendarDayHeaders
              weekStart={state.weekStart}
              todayIndex={state.todayIndex}
              isCurrentWeek={state.isCurrentWeek}
            />
            <CalendarGrid
              events={state.events}
              isCurrentWeek={state.isCurrentWeek}
              todayIndex={state.todayIndex}
              nowY={state.nowY}
              onLanePress={state.openModal}
            />
          </View>
        </ScrollView>
      </ScrollView>
      {state.modal && (
        <EventModal modal={state.modal} onClose={state.closeModal} onSubmit={state.submitModal} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8F4",
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingBottom: 24,
  },
});
