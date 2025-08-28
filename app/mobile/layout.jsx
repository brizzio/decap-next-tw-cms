import MobileNav from "components/navbars/mobile_nav";

export const metadata = {
    title: "Mobile App",
    description: "This is the mobile version optimized as a Progressive Web App.",
    manifest: "/manifest.json",
   
  };

  export const viewport = {
    themeColor: "#000000", // Move it here
  };
  
  export default function MobileLayout({ children }) {
    return (
      <div className="relative mobile-container w-full h-screen">
        <main>{children}</main>
        <MobileNav/>
      </div>
    );
  }
  