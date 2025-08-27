import "./globals.css";
import { SessionProviderWrapper } from "./providers";

export const metadata = {
  title: "Reminder App",
  description: "Admin reminder app with Next.js + NextAuth",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProviderWrapper>{children}</SessionProviderWrapper>
      </body>
    </html>
  );
}
