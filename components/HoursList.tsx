"use client";

import { useEffect, useState } from "react";

type Hour = {
  day: string;
  t: string;
  closed?: boolean;
  open?: string;
  close?: string;
  idx: number;
};

const HOURS: Hour[] = [
  { day: "Mon", t: "Closed", closed: true, idx: 1 },
  { day: "Tue", t: "10:00 — 20:00", open: "10:00", close: "20:00", idx: 2 },
  { day: "Wed", t: "10:00 — 20:00", open: "10:00", close: "20:00", idx: 3 },
  { day: "Thu", t: "10:00 — 20:00", open: "10:00", close: "20:00", idx: 4 },
  { day: "Fri", t: "10:00 — 20:00", open: "10:00", close: "20:00", idx: 5 },
  { day: "Sat", t: "10:00 — 20:00", open: "10:00", close: "20:00", idx: 6 },
  { day: "Sun", t: "10:00 — 19:00", open: "10:00", close: "19:00", idx: 0 },
];

export function HoursList() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    const today = now.getDay();
    const hr = now.getHours() + now.getMinutes() / 60;
    const todays = HOURS.find((h) => h.idx === today);
    if (todays && !todays.closed && todays.open && todays.close) {
      const o = parseInt(todays.open);
      const c = parseInt(todays.close);
      if (hr >= o && hr < c) setOpenIdx(today);
    }
  }, []);

  return (
    <div className="hours-list" id="hoursList">
      {HOURS.map((h) => {
        const isOpen = openIdx === h.idx;
        return (
          <div
            key={h.day}
            className={`h-row ${h.closed ? "closed" : ""} ${isOpen ? "open-now" : ""}`}
          >
            <span className="day">
              {h.day}
              {isOpen && <span className="badge">Open now</span>}
            </span>
            <span className="time">{h.t}</span>
          </div>
        );
      })}
    </div>
  );
}
