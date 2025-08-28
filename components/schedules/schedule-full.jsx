"use client"
import Link from 'next/link';
import React from 'react';
import { IconButton, ButtonGroup, Button } from "@material-tailwind/react";
import { HeartIcon } from '@heroicons/react/24/outline';
import YearSelector from './year-selector';
import { DateFunc } from 'classes/date-functions-class';
import ScheduleCalendar from './schedule-calendar';

export function ScheduleFull() {

    const [fullDate, setFullDate] = React.useState()

    React.useEffect(()=>{
        if(!fullDate){
            setFullDate(DateFunc.fullDate())
        }
    },[])


    return (
        <div className="bg-white text-neutral-600 card">
            <div className="card-body">
                <main className='debug'>
                    <div className='flex items-center justify-around'>
                        <ButtonGroup variant="outline" className='text-slate-800'>
                            <Button className="border-slate-800 bg-none hover:border-slate-800 hover:bg-[#1877F2] hover:brightness-110 text-slate-800">Semana</Button>
                            <Button className="border-slate-800 bg-none hover:border-slate-800 hover:bg-[#1877F2] hover:brightness-110 text-slate-800">Mês</Button>
                            <Button className="border-slate-800 bg-none hover:border-slate-800 hover:bg-[#1877F2] hover:brightness-110 text-slate-800">Ano</Button>
                        </ButtonGroup>
                        <YearSelector/>
                        <IconButton className='border border-gray-800 bg-transparent p-0' size='xs'>
                            <HeartIcon className=" h-4 stroke-2 p-0" />
                        </IconButton>
                        <IconButton className='border border-gray-800 bg-transparent p-0' size='xs'>
                            <HeartIcon className=" h-4 stroke-2 p-0" />
                        </IconButton>
                    </div>
                    <ScheduleCalendar/>
                </main>

            </div>
        </div>
    );
}


/* 
{fullDate && DateFunc.getDatesInISOWeek(fullDate.year, fullDate.weekCount).map(d=>{
                        return(
                            <pre>{JSON.stringify(d)}</pre>
                        )
                    })}
*/