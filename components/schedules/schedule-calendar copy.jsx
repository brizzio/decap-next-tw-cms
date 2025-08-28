import React, { useState, useEffect } from "react";
import { Card } from "@material-tailwind/react";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import "dayjs/locale/pt-br";

dayjs.extend(isoWeek);

dayjs.locale("pt-br"); // Change as needed

const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, "0")}:00`);

const ScheduleCalendar = () => {
  const [currentView, setCurrentView] = useState("week"); // "week", "month", "year"
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [weekDays, setWeekDays] = useState([]);

  useEffect(() => {
    if (currentView === "week") {
      const startOfWeek = currentDate.startOf("isoWeek");
      setWeekDays(Array.from({ length: 7 }, (_, i) => startOfWeek.add(i, "day")));
    }
  }, [currentView, currentDate]);

  const changePeriod = (direction) => {
    setCurrentDate((prev) => {
      if (currentView === "week") {
        return prev.add(direction === "next" ? 1 : -1, "week");
      } else if (currentView === "month") {
        return prev.add(direction === "next" ? 1 : -1, "month");
      } else {
        return prev.add(direction === "next" ? 1 : -1, "year");
      }
    });
  };

  return (
    <Card className="p-4 w-full overflow-x-auto">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => changePeriod("prev")} className="text-xl p-2 hover:bg-gray-200 rounded-md border border-slate-600">
          <ChevronLeftIcon className="h-4 w-4 text-slate-800 stroke-2" />
        </button>
        <h2 className="text-lg font-semibold">
          {currentView === "week" && `Semana ${currentDate.isoWeek()} - ${currentDate.year()}`}
          {currentView === "month" && `${currentDate.format("MMMM YYYY")}`}
          {currentView === "year" && `${currentDate.year()}`}
        </h2>
        <button onClick={() => changePeriod("next")} className="text-xl p-2 hover:bg-gray-200 rounded-md border border-slate-600">
          <ChevronRightIcon className="h-4 w-4 text-slate-800 stroke-2" />
        </button>
      </div>

      <div className="flex justify-center gap-4 mb-4">
        <button onClick={() => setCurrentView("week")} className="p-2 border rounded">Semana</button>
        <button onClick={() => setCurrentView("month")} className="p-2 border rounded">Mês</button>
        <button onClick={() => setCurrentView("year")} className="p-2 border rounded">Ano</button>
      </div>

      {currentView === "week" && (
        <div className="grid grid-cols-8 border-t border-l">
          <div className="border-b border-r p-2 bg-gray-100"></div>
          {weekDays.map((day) => (
            <div key={day} className={`border-b border-r p-2 text-center ${day.isSame(dayjs(), "day") ? "bg-blue-200" : ""}`}>
              {day.format("ddd DD/MM")}
            </div>
          ))}
          {hours.map((hour) => (
            <React.Fragment key={hour}>
              <div className="border-r p-2 text-xs text-right">{hour}</div>
              {weekDays.map((day) => (
                <div key={`${day}-${hour}`} className="border-r border-b h-12 bg-white hover:bg-gray-100 cursor-pointer"></div>
              ))}
            </React.Fragment>
          ))}
        </div>
      )}

      {currentView === "month" && (
        <div className="text-center p-4">Mês: {currentDate.format("MMMM YYYY")}</div>
      )}

      {currentView === "year" && (
        <div className="text-center p-4">Ano: {currentDate.year()}</div>
      )}
    </Card>
  );
};

export default ScheduleCalendar;
