import { SLOT_H, START_H } from "./constants";

export function getWeekStart(date) {
  const nextDate = new Date(date);
  const day = nextDate.getDay();

  nextDate.setDate(nextDate.getDate() - (day === 0 ? 6 : day - 1));
  nextDate.setHours(0, 0, 0, 0);

  return nextDate;
}

export function formatTime(hours, minutes) {
  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;

  return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
}

export function toY(hours, minutes) {
  return ((hours - START_H) * 2 + (minutes >= 30 ? 1 : 0)) * SLOT_H;
}

export function toHeight(startHour, startMinute, endHour, endMinute) {
  const minutes = endHour * 60 + endMinute - startHour * 60 - startMinute;
  return Math.max((minutes / 30) * SLOT_H, SLOT_H);
}

export function getDayDate(weekStart, index) {
  const date = new Date(weekStart);
  date.setDate(date.getDate() + index);
  return date;
}
