"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Ensure that we're in the client-side (window should be defined here)
    if (typeof window !== "undefined") {
      console.log("Client-side rendering detected");

      // Log window width
      console.log("Initial window width:", window.innerWidth);

      // Check device width logic
      const checkDeviceWidth = () => {
        console.log("Checking window width on resize:", window.innerWidth);
        const isMobile = window.innerWidth <= 600;
        if (isMobile) {
          console.log("Redirecting to /mobile/start");
          router.replace("/mobile/start");
        } else {
          console.log("Redirecting to /desktop/home");
          router.replace("/desktop/home");
        }
      };

      // Initial check
      checkDeviceWidth();


      // Cleanup the event listener on component unmount
      return () => {
       
      };
    }
  }, [router]); // Dependency array with router

  return null; // No UI, just redirect logic
}
