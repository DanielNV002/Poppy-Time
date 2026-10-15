import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./CalendarView.scss";
import { formatDate } from "../utils/date";

export default function CalendarView({ entries, selectedDate, onSelectDate }) {
  return (
    <div className="calendar">
      <Calendar
        value={selectedDate}
        onChange={onSelectDate}
        tileContent={({ date, view }) => {
          if (view === "month") {
            const formatted = formatDate(date);
            const entry = entries[formatted];

            if (!entry) return null;

            return (
              <span
                className={`day-dot ${
                  entry.went === true
                    ? "day-dot--green"
                    : entry.went === false
                    ? "day-dot--red"
                    : "day-dot--orange"
                }`}
              />
            );
          }
        }}
      />
    </div>
  );
}
