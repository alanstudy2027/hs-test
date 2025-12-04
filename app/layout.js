import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Hearsight AI",
  description: "YOLOv8 Image & Video Processor",
};

import Sidebar from '../components/Sidebar';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <div className="flex-1 ml-64 overflow-y-auto bg-gray-50">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
