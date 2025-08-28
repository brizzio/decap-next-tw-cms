"use client"
import AccountDropdown3 from 'components/account/dropdown';
import { ScheduleFull } from 'components/schedules/schedule-full';
import Link from 'next/link';


export default function Home() {
    return (
        <main className="flex flex-col gap-8 sm:gap-16">
            
                Desktop Home Page
                <ScheduleFull/>
                <AccountDropdown3/>
        </main>
    );
}

