/* =========================================================
   Calendario · .ics + Google Calendar
   ========================================================= */

import { EVENT, MAPS } from "./config.js";

function escapeIcs(value) {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

function utcStamp(date = new Date()) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function buildGoogleCalendarUrl() {
  const url = new URL("https://calendar.google.com/calendar/render");

  url.searchParams.set("action", "TEMPLATE");
  url.searchParams.set("text", EVENT.title);
  url.searchParams.set(
    "dates",
    `${EVENT.calendar.startUtc}/${EVENT.calendar.endUtc}`
  );
  url.searchParams.set(
    "details",
    "Una noche de quinta, brindis y fogata. Confirmá tu asistencia por WhatsApp."
  );
  url.searchParams.set(
    "location",
    `${EVENT.venue} (${EVENT.coordinates})`
  );

  return url.toString();
}

function buildIcsFile() {
  const description =
    "Una noche de quinta, brindis y fogata. Confirmá tu asistencia por WhatsApp.";
  const location = `${EVENT.venue} (${EVENT.coordinates})`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mis 30 - Mateo//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE",
    `TZID:${EVENT.calendar.timezone}`,
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:-0400",
    "TZOFFSETTO:-0400",
    "TZNAME:BOT",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    "UID:mateo-30-20271218@mis30.demo",
    `DTSTAMP:${utcStamp()}`,
    `DTSTART;TZID=${EVENT.calendar.timezone}:${EVENT.calendar.startLocal}`,
    `DTEND;TZID=${EVENT.calendar.timezone}:${EVENT.calendar.endLocal}`,
    `SUMMARY:${escapeIcs(EVENT.title)}`,
    `LOCATION:${escapeIcs(location)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `URL:${MAPS.link}`,
    "STATUS:CONFIRMED",
    "TRANSP:OPAQUE",
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcs(EVENT.title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

function downloadIcs() {
  const blob = new Blob([buildIcsFile()], {
    type: "text/calendar;charset=utf-8",
  });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = objectUrl;
  link.download = "Mateo-30.ics";
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}

export function initCalendar() {
  const googleLink = document.getElementById("google-calendar");
  const downloadButton = document.getElementById("download-ics");

  if (googleLink) {
    googleLink.href = buildGoogleCalendarUrl();
  }

  if (downloadButton) {
    downloadButton.addEventListener("click", downloadIcs);
  }
}
