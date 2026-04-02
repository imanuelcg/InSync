import { useState } from "react";

import { DAYS, MONTHS, SLOT_H, START_H, TOTAL_SLOTS } from "../constants";
import { INITIAL_EVENTS, INITIAL_NOTIFICATIONS } from "../data";
import { formatTime, getDayDate, getWeekStart, toY } from "../utils";

export function useCalendarState() {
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

  const weekEnd = getDayDate(weekStart, 6);
  const startMonth = MONTHS[weekStart.getMonth()];
  const endMonth = MONTHS[weekEnd.getMonth()];
  const weekLabel =
    startMonth === endMonth
      ? `${startMonth} ${weekStart.getFullYear()}`
      : `${startMonth}–${endMonth} ${weekStart.getFullYear()}`;

  function stepWeek(direction) {
    const next = new Date(weekStart);
    next.setDate(next.getDate() + direction * 7);
    setWeekStart(next);
  }

  function openModal(day, owner, locationY) {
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

  function submitModal({ title, sh, sm, eh, em }) {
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
    setEvents((current) => current.map((e) => (e.id === notification.eid ? { ...e, s: "ok" } : e)));
    setNotifications((current) => current.filter((n) => n.id !== notification.id));
    setShowNotifications(false);
  }

  function declineInvite(notification) {
    setEvents((current) => current.filter((e) => e.id !== notification.eid));
    setNotifications((current) => current.filter((n) => n.id !== notification.id));
    setShowNotifications(false);
  }

  function syncCalendar() {
    if (synced) return;
    const timestamp = Date.now();
    setEvents((current) => [
      ...current,
      { id: `sy${timestamp}a`, t: "Dentist", day: 1, sh: 8, sm: 0, eh: 9, em: 0, o: "you", s: "sync" },
      { id: `sy${timestamp}b`, t: "Haircut", day: 5, sh: 11, sm: 0, eh: 12, em: 0, o: "you", s: "sync" },
    ]);
    setSynced(true);
  }

  return {
    weekStart,
    events,
    notifications,
    modal,
    showNotifications,
    synced,
    todayIndex,
    isCurrentWeek,
    nowY,
    weekLabel,
    goToPrevWeek: () => stepWeek(-1),
    goToNextWeek: () => stepWeek(1),
    goToToday: () => setWeekStart(getWeekStart(new Date())),
    toggleNotifications: () => setShowNotifications((v) => !v),
    closeNotifications: () => setShowNotifications(false),
    openModal,
    closeModal: () => setModal(null),
    submitModal,
    acceptInvite,
    declineInvite,
    syncCalendar,
  };
}
