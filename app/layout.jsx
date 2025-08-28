import { Inter } from "next/font/google";
import '../styles/globals.css';
import { ThemeProvider } from "@material-tailwind/react";


const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter", // Optional for Tailwind integration
  });

export const metadata = {
    title: {
        template: '%s | DDO',
        default: 'DOCDO'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" data-theme="lofi" className={inter.variable}>
            <head>
                <link rel="icon" href="/favicon.ico" sizes="any" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </head>
            <body className="antialiased text-white bg-[#0F4663] grow">
                <ThemeProvider 
                 theme={{
                    primary: "#2bdcd2",  // Define primary color here
                    secondary: "#016968", // Define other colors as needed
                    info: "#2bdcd2",
                }}
                >
                    {children}
               </ThemeProvider>
            </body>
        </html>
    );
}
