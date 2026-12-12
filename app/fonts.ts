import localFont from "next/font/local";

export const satoshi = localFont({
  src: "../public/assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Variable.woff2",
  weight: "300 900",          // variable range
  variable: "--font-satoshi",
  display: "swap",
});

export const redaction = localFont({
  src: "../public/assets/fonts/redaction/Redaction_2_001/webfonts/Redaction_50-Regular.woff2",
  variable: "--font-redaction",
  display: "swap",
});

export const departure = localFont({
  src: "../public/assets/fonts/DepartureMono-1.500/DepartureMono-Regular.woff2",
  variable: "--font-departure",
  display: "swap",
});
