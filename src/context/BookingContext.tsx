"use client";

import * as React from "react";

interface BookingContextValue {
  selectedRoom: string | null;
  requestBooking: (roomName: string) => void;
  clearSelectedRoom: () => void;
}

const BookingContext = React.createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [selectedRoom, setSelectedRoom] = React.useState<string | null>(null);

  const requestBooking = React.useCallback((roomName: string) => {
    setSelectedRoom(roomName);
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.href = "/#booking";
    }
  }, []);

  const clearSelectedRoom = React.useCallback(() => setSelectedRoom(null), []);

  return (
    <BookingContext.Provider value={{ selectedRoom, requestBooking, clearSelectedRoom }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = React.useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
