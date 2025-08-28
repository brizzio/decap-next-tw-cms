"use client"
import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

export default function YearSelector(){
    const [year, setYear] = useState(new Date().getFullYear());

    const handlePrevYear = () => {
        setYear(prevYear => prevYear - 1);
    };

    const handleNextYear = () => {
        setYear(prevYear => prevYear + 1);
    };

    return (
        <div className="flex items-center space-x-4 text-slate-800">
            <button
                onClick={handlePrevYear}
                className="text-xl p-2 hover:bg-gray-200 rounded-md border border-slate-600"
            >
                <ChevronLeftIcon className="h-4 w-4 text-slate-800 stroke-2"/>
            </button>

            <span className="text-xl font-medium">{year}</span>

            <button
                onClick={handleNextYear}
                className="text-xl p-2 hover:bg-gray-200 rounded-md border border-slate-600"
            >
                <ChevronRightIcon className="h-4 w-4 text-slate-800 stroke-2"/>
            </button>
        </div>
    );
};

