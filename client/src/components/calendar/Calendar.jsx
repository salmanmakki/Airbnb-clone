// client/src/pages/Room/components/calendar/Calendar.jsx
import { useMemo, useState, useEffect } from "react";
import "./Calendar.css";

const WEEK_DAYS = [
  { key: "sun", label: "S" },
  { key: "mon", label: "M" },
  { key: "tue", label: "T" },
  { key: "wed", label: "W" },
  { key: "thu", label: "T" },
  { key: "fri", label: "F" },
  { key: "sat", label: "S" },
];

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}
function endOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}
function sameDay(a, b) {
  return (
    a &&
    b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
function isBefore(a, b) {
  return a.getTime() < b.getTime();
}
function daysBetween(a, b) {
  const ms = Math.abs(b.getTime() - a.getTime());
  return Math.floor(ms / (24 * 60 * 60 * 1000));
}

const Calendar = ({ initialMonth = new Date(), onRangeChange }) => {
  const [displayMonth, setDisplayMonth] = useState(startOfMonth(initialMonth));
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  useEffect(() => {
    if (typeof onRangeChange === "function") {
      onRangeChange({ startDate, endDate });
    }
  }, [startDate, endDate, onRangeChange]);

  // build calendar days for the displayMonth
  const calendar = useMemo(() => {
    const first = startOfMonth(displayMonth);
    const last = endOfMonth(displayMonth);

    const firstWeekday = first.getDay(); // 0..6
    const totalDays = last.getDate(); // number of days in month

    const cells = [];
    // leading blanks
    for (let i = 0; i < firstWeekday; i++) {
      cells.push(null);
    }
    // actual days
    for (let d = 1; d <= totalDays; d++) {
      cells.push(
        new Date(displayMonth.getFullYear(), displayMonth.getMonth(), d)
      );
    }
    // optionally pad to fill last week (not required but keeps grid consistent)
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }
    return cells;
  }, [displayMonth]);

  const handlePrev = () =>
    setDisplayMonth(
      new Date(displayMonth.getFullYear(), displayMonth.getMonth() - 1, 1)
    );
  const handleNext = () =>
    setDisplayMonth(
      new Date(displayMonth.getFullYear(), displayMonth.getMonth() + 1, 1)
    );

  const handleClickDay = (day) => {
    if (!day) return;
    // if no start -> set start
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
      return;
    }
    // start exists, no end -> choose end (allow swapping if clicked before start)
    if (isBefore(day, startDate)) {
      setEndDate(startDate);
      setStartDate(day);
    } else {
      setEndDate(day);
    }
  };

  const nights = startDate && endDate ? daysBetween(startDate, endDate) : 0;
  const formattedRange =
    startDate && endDate
      ? `${startDate.getDate()} ${startDate.toLocaleString(undefined, {
          month: "short",
        })} ${startDate.getFullYear()} - ${endDate.getDate()} ${endDate.toLocaleString(
          undefined,
          { month: "short" }
        )} ${endDate.getFullYear()}`
      : startDate
      ? `${startDate.getDate()} ${startDate.toLocaleString(undefined, {
          month: "short",
        })} ${startDate.getFullYear()}`
      : "Choose dates";

  return (
    <div className="cal-wrap">
      <div className="cal-summary">
        <div className="cal-nights">
          {nights > 0 ? `${nights} night${nights > 1 ? "s" : ""}` : "—"}
        </div>
        <div className="cal-dates">
          {startDate ? formattedRange : "Choose dates"}
        </div>
      </div>

      <div className="cal-header">
        <button
          className="cal-arrow"
          onClick={handlePrev}
          aria-label="Previous month"
        >
          ‹
        </button>
        <div className="cal-month-label">
          {displayMonth.toLocaleString(undefined, {
            month: "long",
            year: "numeric",
          })}
        </div>
        <button
          className="cal-arrow"
          onClick={handleNext}
          aria-label="Next month"
        >
          ›
        </button>
      </div>

      <div className="cal-grid">
        {WEEK_DAYS.map((d) => (
  <div key={d.key} className="cal-weekday">{d.label}</div>
))}

        {calendar.map((cell, idx) => {
          const isEmpty = cell === null;
          const isStart = !isEmpty && startDate && sameDay(cell, startDate);
          const isEnd = !isEmpty && endDate && sameDay(cell, endDate);
          const inRange =
            !isEmpty &&
            startDate &&
            endDate &&
            !isBefore(cell, startDate) &&
            !isBefore(endDate, cell);
          const isDisabled = false; // you can set rules (past days etc.)

          return (
            <div
              key={idx}
              className={[
                "cal-cell",
                isEmpty ? "empty" : "",
                isDisabled ? "disabled" : "",
                inRange ? "in-range" : "",
              ].join(" ")}
              onClick={() => !isEmpty && !isDisabled && handleClickDay(cell)}
            >
              {!isEmpty && (
                <>
                  <div
                    className={`cal-day ${isStart ? "start" : ""} ${
                      isEnd ? "end" : ""
                    }`}
                  >
                    {isStart || isEnd ? (
                      <div className="cal-circle">
                        <span>{cell.getDate()}</span>
                      </div>
                    ) : (
                      <span className="cal-number">{cell.getDate()}</span>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
