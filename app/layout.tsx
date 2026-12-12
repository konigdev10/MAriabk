import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Maria BAKEKOLO — Community Manager pour ONG à Brazzaville",
  description:
    "BAKEKOLO OTEYBET Guychelvie Maria Germina — community manager freelance et social media manager à Brazzaville, aussi à distance. Travaille uniquement avec des ONG : TikTok, Facebook, LinkedIn, affiches d’événements, vidéos CapCut, publicité Meta et modération. WhatsApp 05 503 93 06, mariabakekolo916@gmail.com.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
