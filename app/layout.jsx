import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/manrope/wght.css";
import { companyName, siteOrigin } from "./brand";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: `${companyName} | Texas Commercial Banking`, template: `%s | ${companyName}` },
  description: `Meet the team at ${companyName} Explore our plans for a Texas commercial bank and request access to investor materials.`,
  icons: { icon: "/cannon-mark.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
