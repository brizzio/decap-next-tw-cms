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
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
