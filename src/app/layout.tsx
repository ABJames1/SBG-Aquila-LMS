import "@fontsource-variable/inter";
import "./globals.css";
export const metadata = { title: "Dashboard | Aquila · AWS SBG" };
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
