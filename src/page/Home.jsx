import { useState } from "react";
import CalendarView from "../components/CalendarView";
import TodayModal from "../components/TodayModal";
import { useEntries } from "../hooks/useEntries";
import Button from "../components/Button";
import { formatDate } from "../utils/date";
import "./Home.scss";

export default function Home() {
  const { entries, setDayStatus, clearDayStatus } = useEntries();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="app">
      <h1 className="title">Poppy Time</h1>
      <p>Controla tu cuerpo, controla tu vida</p>

      <div className="calendar-wrapper">
        <CalendarView
          entries={entries}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
      </div>

      <Button onClick={() => setIsModalOpen(true)}>Modificar día</Button>

      <TodayModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelect={(went) => {
          const date = formatDate(selectedDate);

          if (went === null) {
            clearDayStatus(date); // ← limpia el día
          } else {
            setDayStatus(date, went); // ← guarda true/false
          }
        }}
      />

      {/* <div className="extra-section">Zona futura</div> */}
    </div>
  );
}
