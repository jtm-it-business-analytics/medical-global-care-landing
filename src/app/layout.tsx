import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--nf-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--nf-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Medical Global Care | Dra. Nieto — Dermatología en Surco, Lima",
  description:
    "Centro de especialidades médicas y estética en Surco, Lima. Atención personalizada con enfoque integral en diagnóstico, tratamiento y prevención dermatológica.",
  metadataBase: new URL("https://medicalglobalcare.pe"),
  openGraph: {
    title: "Medical Global Care | Dra. Nieto — Dermatología en Surco, Lima",
    description:
      "Centro de especialidades médicas y estética en Surco, Lima. Atención personalizada con enfoque integral en diagnóstico, tratamiento y prevención dermatológica.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medical Global Care | Dra. Nieto",
    description:
      "Centro de especialidades médicas y estética en Surco, Lima.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-PE"
      className={`${playfair.variable} ${montserrat.variable}`}
    >
      <body className="bg-mgc-black text-mgc-cream font-montserrat antialiased">
        {children}
      </body>
    </html>
  );
}
