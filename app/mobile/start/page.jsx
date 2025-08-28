'use client'; // Ensure it's a Client Component since it uses useEffect and useState

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function MobileStartPage() {
  const [isMobile, setIsMobile] = useState(true);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallButton, setShowInstallButton] = useState(false);
  const router = useRouter();

  useEffect(() => {
   /*  const userAgent = navigator.userAgent.toLowerCase();
    const mobileCheck = /android|iphone|ipad|ipod|mobile/i.test(userAgent);
    setIsMobile(mobileCheck);

    console.log("mobile", mobileCheck);
    if (!mobileCheck) {
      router.replace('/');
    } */

    const handleBeforeInstallPrompt = (e) => {
        console.log("beforeinstallprompt event triggered!");
        e.preventDefault(); // Prevent default browser prompt
        setDeferredPrompt(e); // Store the event
        setShowInstallButton(true); // Show the install button
        console.log("PWA install prompt saved");
      };
    
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    
    return () => {
        window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, [router]);

  const handleInstallClick = async () => {
    console.log("handleInstallClick");
  
    if (deferredPrompt) {
      deferredPrompt.prompt(); // Show install prompt
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response to the install prompt: ${outcome}`);
  
      if (outcome === "accepted") {
        console.log("User installed the PWA!");
        setShowInstallButton(false); // Hide button
      } else {
        console.log("User dismissed the PWA install.");
      }
  
      setDeferredPrompt(null); // Clear after interaction
    } else {
      console.log("No install prompt available");
    }
  };

  if (!isMobile) return null; // Prevents rendering on non-mobile devices

  return (
    <div className="p-6 text-center">
      <h1>Mobile Application (PWA)</h1>
      <p>This is the mobile version optimized as a Progressive Web App.</p>
      {showInstallButton  && (
        <button className={`bg-red-500`}onClick={handleInstallClick}>Install App</button>
      )}
    </div>
  );
}
