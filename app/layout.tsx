import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlackLens – Track which Slack channels waste your time",
  description: "Analyze Slack usage patterns, see time spent per channel, identify low-value conversations and clean up channel clutter."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="323cca1c-e199-4a0a-9280-8b9d8fcb57fc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
