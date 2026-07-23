import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/component/Navbar"; 
import Footer from "@/component/Footer"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Chanuka Dilshan - Portfolio",
  description: "Creative Full-Stack Developer & Tech Creator at XCODERS Lanka",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#030303] text-white overflow-x-hidden`}>
        
  
        <Navbar />

        <div className="min-h-screen">
          {children}
        </div>

        <Footer />

      </body>
    </html>
  );
}