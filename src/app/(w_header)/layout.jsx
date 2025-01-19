import { Geist, Geist_Mono } from "next/font/google";
import "src/app/globals.css";
import UserHeader from 'src/app/components/UserHeader.jsx';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "RjChiba - Personal Website",
  description: "RjChiba's personal website",
};

export default function WHeaderLayout({ children }) {
  return (
    <> 
      <UserHeader />
      {children}
    </>
  );
}
