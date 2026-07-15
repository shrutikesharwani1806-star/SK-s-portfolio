import { Playfair_Display, Dancing_Script, Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400","500","600","700"],
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

export const metadata = {
  title: "Shruti Kesharwani | MERN Stack Developer",
  description: "Portfolio of Shruti Kesharwani — MERN Stack Developer & Frontend Engineer. A storytelling portfolio built in diary style.",
  keywords: ["MERN Stack Developer", "Frontend Engineer", "React", "Next.js", "Node.js", "MongoDB", "Shruti Kesharwani"],
  openGraph: {
    title: "Shruti Kesharwani | MERN Stack Developer",
    description: "A storytelling portfolio — built in diary style.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dancing.variable} ${inter.variable} ${bebas.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Caveat:wght@400;500;600;700&family=Crimson+Pro:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Special+Elite&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="font-body bg-[#080605] text-paper antialiased"
        style={{ fontFamily: "'Crimson Pro', Georgia, serif" }}
      >
        {children}
      </body>
    </html>
  );
}
