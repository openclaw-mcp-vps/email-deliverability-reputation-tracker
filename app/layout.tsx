import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Email Deliverability & Reputation Tracker",
  description: "Monitor email sender reputation across Gmail, Outlook, and Yahoo. Get actionable tips to improve deliverability."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3fe8370b-1054-4cb1-bda6-cbc7041ebd4c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
