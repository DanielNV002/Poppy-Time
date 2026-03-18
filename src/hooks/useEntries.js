import { useEffect, useState } from "react";

const STORAGE_KEY = "poopytime-data";

export function useEntries() {
  const [entries, setEntries] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  function setDayStatus(dateString, went) {
    setEntries((prev) => ({
      ...prev,
      [dateString]: {
        ...prev[dateString],
        went,
        notes: prev[dateString]?.notes || "",
        type: prev[dateString]?.type || null,
        createdAt: prev[dateString]?.createdAt || new Date().toISOString(),
      },
    }));
  }

  function clearDayStatus(dateString) {
    setEntries((prev) => {
      const updated = { ...prev };
      delete updated[dateString]; // ← elimina el día por completo
      return updated;
    });
  }

  return { entries, setDayStatus, clearDayStatus };
}
