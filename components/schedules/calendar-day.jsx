"use client"
import { useState, useEffect } from "react";
import { DateFunc } from "classes/date-functions-class";

export default function CalendarDay({day}){
    const [year, setYear] = useState(new Date().getFullYear());
    const [isToday, setIsToday] = useState(false)

    
    useEffect(()=>{
        console.log('calendar day', day)
    },[])
   

    return (
        <div className={`flex justify-center`}>
            <div className={`flex h-20 flex-col ${isToday? "bg-slate-900 text-slate-50" : ""} w-[70%] items-center justify-center text-sm rounded-lg border border-slate-800`}>
                <div>{day.weekday.substring(0, 3).toUpperCase()}</div>
                <div className="text-3xl">{day.day}</div>
            </div>
        </div>
        
         
    );
};

/* 
 <div 
            className={`p-2 text-center ${day.dayIndex === DateFunc.fullDate().dayIndex ? "bg-blue-200" : ""}`}>
                {`${day.weekday.substring(0, 3)} ${day.day}/${day.month}`}
            </div>
*/