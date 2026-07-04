import "./globals.css";

export const metadata = {
  title: "Play Store Analytics Dashboard",
  description: "6-task Play Store data analytics dashboard with time-gated charts",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
