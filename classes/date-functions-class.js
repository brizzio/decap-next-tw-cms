const oneDay = 1000 * 60 * 60 * 24;

export class DateFunc{

    
    static fullDate(date=null, locale = "pt-BR"){
        
        const today = date?date: new Date();

       

        // Extract Year, Month, Day, and Weekday
        const year = new Intl.DateTimeFormat(locale, { year: "numeric" }).format(today);
        const month = new Intl.DateTimeFormat(locale, { month: "2-digit" }).format(today); // Two-digit month
        const day = new Intl.DateTimeFormat(locale, { day: "2-digit" }).format(today);
        const weekday = new Intl.DateTimeFormat(locale, { weekday: "long" }).format(today); // Full weekday name


        // Get Day Index in the Year
        const startOfYear = new Date(year, 0, 0);
        const diff = today - startOfYear;
        
        const dayIndex = Math.floor(diff / oneDay);

        const weekCount = DateFunc.getISOWeek(today);



        console.log({ year, month, day, dayIndex, weekCount, weekday });

        return{ 
            year, 
            month, 
            day, 
            dayIndex, 
            weekCount,
            weekday,
            date:today.toISOString().split("T")[0]
        }

    }

     // Get Week Count (ISO 8601 - Weeks Start on Monday)
     static getISOWeek = (date) => {
        const tempDate = new Date(date);
        tempDate.setHours(0, 0, 0, 0);
        
        // Thursday of the current week
        tempDate.setDate(tempDate.getDate() + 3 - (tempDate.getDay() || 7));
        
        const firstThursday = new Date(tempDate.getFullYear(), 0, 4);
        
        // Calculate ISO week number
        return Math.ceil(((tempDate - firstThursday) / oneDay + firstThursday.getDay() + 1) / 7);
    };

    static getDatesInISOWeek = (year, weekNumber, locale = "pt-BR") => {
        const firstThursday = new Date(year, 0, 4); // January 4th ensures the first ISO week
        const firstThursdayDay = firstThursday.getDay() || 7; // Adjust Sunday (0) to 7
    
        // Find the first Monday of the year (start of ISO week 1)
        const firstMonday = new Date(firstThursday);
        firstMonday.setDate(firstThursday.getDate() - firstThursdayDay + 1);
    
        // Calculate the Monday of the target week
        const weekStart = new Date(firstMonday);
        weekStart.setDate(firstMonday.getDate() + (weekNumber - 1) * 7);
    
        // Generate an array of 7 days (Monday to Sunday)
        return Array.from({ length: 7 }, (_, i) => {
            const date = new Date(weekStart);
            date.setDate(weekStart.getDate() + i);
    
            return {
                year: date.getFullYear(),
                month: String(date.getMonth() + 1).padStart(2, "0"), // Ensure 2-digit month
                day: String(date.getDate()).padStart(2, "0"), // Ensure 2-digit day
                dayIndex: Math.floor((date - new Date(year, 0, 1)) / (1000 * 60 * 60 * 24)) + 1,
                weekCount: weekNumber,
                weekday: new Intl.DateTimeFormat(locale, { weekday: "long" }).format(date),
            };
        });
    };
}