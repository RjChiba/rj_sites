import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import UserFooter from 'src/app/components/UserFooter';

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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/*<UserHeader />*/}
        {children}
        <UserFooter />
      </body>
    </html>
  );
}
