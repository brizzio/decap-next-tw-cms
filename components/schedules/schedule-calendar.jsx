import React, { useState, useEffect } from "react";
import { Card } from "@material-tailwind/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { DateFunc } from "../../classes/date-functions-class"
import CalendarDay from "./calendar-day";

const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, "0")}:00`);

const ScheduleCalendar = () => {
  const [currentView, setCurrentView] = useState("week"); // "week", "month", "year"
  const [currentDate, setCurrentDate] = useState(new Date());
  const [weekDays, setWeekDays] = useState([]);

  useEffect(() => {
    if (currentView === "week") {
      const { year, weekCount } = DateFunc.fullDate(currentDate);
      setWeekDays(DateFunc.getDatesInISOWeek(year, weekCount));
    }
  }, [currentView, currentDate]);

  const changePeriod = (direction) => {
    setCurrentDate((prev) => {
      const increment = direction === "next" ? 1 : -1;
      if (currentView === "week") {
        return new Date(prev.setDate(prev.getDate() + increment * 7));
      } else if (currentView === "month") {
        return new Date(prev.setMonth(prev.getMonth() + increment));
      } else {
        return new Date(prev.setFullYear(prev.getFullYear() + increment));
      }
    });
  };

  return (
    <Card className="p-4 w-full overflow-x-auto">
      <div className="flex max-w-2xl items-center justify-center gap-2 mb-4 mx-auto">
        <button onClick={() => changePeriod("prev")} className="text-xl p-2 hover:bg-gray-200 rounded-md border border-slate-600">
          <ChevronLeftIcon className="h-4 w-4 text-slate-800 stroke-2" />
        </button>
        <h2 className="text-lg font-semibold">
          {currentView === "week" && `Semana ${DateFunc.fullDate(currentDate).weekCount} - ${currentDate.getFullYear()}`}
          {currentView === "month" && `${new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(currentDate)}`}
          {currentView === "year" && `${currentDate.getFullYear()}`}
        </h2>
        <button onClick={() => changePeriod("next")} className="text-xl p-2 hover:bg-gray-200 rounded-md border border-slate-600">
          <ChevronRightIcon className="h-4 w-4 text-slate-800 stroke-2" />
        </button>
      </div>

      
      {currentView === "week" && (
        <div className="grid grid-cols-8">
          <div className="p-2"></div>
          {weekDays.map((day) => (
           <CalendarDay day={day} key={day.day}/>
          ))}
          {hours.map((hour) => (
            <React.Fragment key={hour}>
              <div className="border-r p-2 text-xs text-right">{hour}</div>
              {weekDays.map((day) => (
                <div key={`${day.day}-${hour}`} className="h-12 bg-white hover:bg-gray-100 cursor-pointer"></div>
              ))}
            </React.Fragment>
          ))}
        </div>
      )}

      {currentView === "month" && (
        <div className="text-center p-4">Mês: {new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(currentDate)}</div>
      )}

      {currentView === "year" && (
        <div className="text-center p-4">Ano: {currentDate.getFullYear()}</div>
      )}
    </Card>
  );
};

export default ScheduleCalendar;
