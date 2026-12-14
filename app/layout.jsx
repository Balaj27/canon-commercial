import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/manrope/wght.css";
import "./globals.css";

export const metadata = {
  title: "Canon Commercial | Texas Commercial Banking",
  description: "Meet the Canon Commercial team, explore our plans for a Texas commercial bank, and request access to investor materials.",
  icons: { icon: "/canon-mark.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
