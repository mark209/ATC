import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATC Systems & Solutions",
  description:
    "ATC Systems & Solutions designs software, automation platforms, websites, and operational systems for scalable digital infrastructure."
};

const themeScript = `
(() => {
  try {
    const stored = localStorage.getItem("atc-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (!stored && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  } catch (_) {}
})();
`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
