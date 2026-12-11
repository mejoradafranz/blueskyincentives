import { useState } from "react";
import "./DateTimePicker.css";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_LABEL_FORMAT = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });

// Business hours are fixed in Pacific Time (GMT-08:00). Slots are defined as
// 24-hour Pacific hours, then shifted to the visitor's selected GMT zone for display.
const BASE_SLOTS_PACIFIC_HOUR = [9, 10, 11, 13, 14, 15, 16];
const PACIFIC_OFFSET = -8;

// Every standard GMT/UTC offset in use worldwide, in half-/quarter-hour increments,
// each paired with representative cities so visitors can find their own.
const GMT_OFFSETS: { offset: number; cities: string }[] = [
  { offset: -12, cities: "Baker Island" },
  { offset: -11, cities: "Pago Pago, Niue" },
  { offset: -10, cities: "Honolulu" },
  { offset: -9.5, cities: "Marquesas Islands" },
  { offset: -9, cities: "Anchorage" },
  { offset: -8, cities: "Los Angeles, Vancouver" },
  { offset: -7, cities: "Denver, Phoenix" },
  { offset: -6, cities: "Chicago, Mexico City" },
  { offset: -5, cities: "New York, Toronto, Lima" },
  { offset: -4, cities: "Santiago, Halifax, La Paz" },
  { offset: -3.5, cities: "Newfoundland" },
  { offset: -3, cities: "São Paulo, Buenos Aires" },
  { offset: -2, cities: "South Georgia" },
  { offset: -1, cities: "Azores, Cape Verde" },
  { offset: 0, cities: "London, Lisbon, Accra" },
  { offset: 1, cities: "Paris, Berlin, Lagos" },
  { offset: 2, cities: "Cairo, Athens, Johannesburg" },
  { offset: 3, cities: "Moscow, Nairobi, Riyadh" },
  { offset: 3.5, cities: "Tehran" },
  { offset: 4, cities: "Dubai, Baku" },
  { offset: 4.5, cities: "Kabul" },
  { offset: 5, cities: "Karachi, Tashkent" },
  { offset: 5.5, cities: "Mumbai, New Delhi, Colombo" },
  { offset: 5.75, cities: "Kathmandu" },
  { offset: 6, cities: "Dhaka, Almaty" },
  { offset: 6.5, cities: "Yangon" },
  { offset: 7, cities: "Bangkok, Jakarta, Ho Chi Minh City" },
  { offset: 8, cities: "Beijing, Taipei, Singapore, Perth" },
  { offset: 8.75, cities: "Eucla" },
  { offset: 9, cities: "Tokyo, Seoul, Osaka" },
  { offset: 9.5, cities: "Adelaide, Darwin" },
  { offset: 10, cities: "Sydney, Melbourne, Guam" },
  { offset: 10.5, cities: "Lord Howe Island" },
  { offset: 11, cities: "Solomon Islands, Nouméa" },
  { offset: 12, cities: "Auckland, Fiji" },
  { offset: 12.75, cities: "Chatham Islands" },
  { offset: 13, cities: "Samoa, Tonga" },
  { offset: 14, cities: "Kiribati (Line Islands)" },
];

function formatGmtOffset(offset: number) {
  const sign = offset < 0 ? "-" : "+";
  const abs = Math.abs(offset);
  const hours = Math.floor(abs);
  const minutes = Math.round((abs - hours) * 60);
  return `GMT${sign}${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

const TIME_ZONES = GMT_OFFSETS.map(({ offset, cities }) => ({
  value: String(offset),
  offset,
  gmtLabel: formatGmtOffset(offset),
  label: `${formatGmtOffset(offset)} — ${cities}`,
}));

function formatSlot(pacificHour: number, zoneOffset: number) {
  const offsetFromPacific = zoneOffset - PACIFIC_OFFSET;
  const totalMinutes = (((pacificHour * 60 + offsetFromPacific * 60) % 1440) + 1440) % 1440;
  const hours24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const period = hours24 >= 12 ? "PM" : "AM";
  const displayHour = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const minuteStr = minutes === 0 ? "00" : String(minutes).padStart(2, "0");
  return `${displayHour}:${minuteStr} ${period}`;
}

function isPastDay(date: Date, today: Date) {
  return date < today;
}

function isWeekend(date: Date) {
  const day = date.getDay();
  return day === 0 || day === 6;
}

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function DateTimePicker({
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}: {
  selectedDate: Date | null;
  selectedTime: string | null;
  onSelectDate: (date: Date) => void;
  onSelectTime: (time: string) => void;
}) {
  const today = startOfDay(new Date());
  const [viewMonth, setViewMonth] = useState(() => {
    const d = new Date(today);
    d.setDate(1);
    return d;
  });
  const [timezone, setTimezone] = useState(String(PACIFIC_OFFSET));

  const activeZone = TIME_ZONES.find((z) => z.value === timezone) ?? TIME_ZONES[0];
  const slots = BASE_SLOTS_PACIFIC_HOUR.map((hour) => {
    const shortLabel = formatSlot(hour, activeZone.offset);
    return { shortLabel, fullLabel: `${shortLabel} (${activeZone.gmtLabel})` };
  });
  const businessHoursStart = formatSlot(8, activeZone.offset);
  const businessHoursEnd = formatSlot(17, activeZone.offset);

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingBlanks = firstDayOfMonth.getDay();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < leadingBlanks; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const canGoPrev =
    viewMonth.getFullYear() > today.getFullYear() || viewMonth.getMonth() > today.getMonth();

  function goToMonth(offset: number) {
    setViewMonth((prev) => {
      const next = new Date(prev);
      next.setMonth(prev.getMonth() + offset);
      return next;
    });
  }

  function handleTimezoneChange(value: string) {
    setTimezone(value);
    // Previously selected time was labeled for the old zone — clear it so the
    // visitor reselects against the newly shown slots.
    onSelectTime("");
  }

  return (
    <div className="date-time-picker">
      <div className="date-time-picker__calendar">
        <div className="date-time-picker__nav">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => goToMonth(-1)}
            disabled={!canGoPrev}
          >
            ‹
          </button>
          <span>{MONTH_LABEL_FORMAT.format(viewMonth)}</span>
          <button type="button" aria-label="Next month" onClick={() => goToMonth(1)}>
            ›
          </button>
        </div>

        <div className="date-time-picker__weekdays">
          {WEEKDAY_LABELS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div className="date-time-picker__grid">
          {cells.map((date, i) => {
            if (!date) return <span key={`blank-${i}`} />;
            const disabled = isPastDay(date, today) || isWeekend(date);
            const isSelected =
              selectedDate && startOfDay(selectedDate).getTime() === date.getTime();
            return (
              <button
                key={date.toISOString()}
                type="button"
                className={`date-time-picker__day ${isSelected ? "date-time-picker__day--selected" : ""}`}
                disabled={disabled}
                onClick={() => onSelectDate(date)}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      <div className="date-time-picker__times">
        <div className="date-time-picker__field">
          <label htmlFor="date-time-picker-tz">Time Zone</label>
          <select
            id="date-time-picker-tz"
            value={timezone}
            onChange={(e) => handleTimezoneChange(e.target.value)}
          >
            {TIME_ZONES.map((zone) => (
              <option key={zone.value} value={zone.value}>
                {zone.label}
              </option>
            ))}
          </select>
        </div>

        <p className="date-time-picker__times-label">
          {selectedDate
            ? `Available times — ${selectedDate.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}`
            : "Pick a date to see available times"}
        </p>
        <div className="date-time-picker__slots">
          {slots.map((slot) => (
            <button
              key={slot.fullLabel}
              type="button"
              className={`date-time-picker__slot ${selectedTime === slot.fullLabel ? "date-time-picker__slot--selected" : ""}`}
              disabled={!selectedDate}
              onClick={() => onSelectTime(slot.fullLabel)}
            >
              {slot.shortLabel}
            </button>
          ))}
        </div>
        <p className="date-time-picker__hours">
          Business hours: Monday–Friday, {businessHoursStart}–{businessHoursEnd} ({activeZone.gmtLabel})
        </p>
      </div>
    </div>
  );
}
