import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Inter } from "next/font/google";
import { STORAGE_KEYS, profile, type Lang } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const themeKey = JSON.stringify(STORAGE_KEYS.theme);
const bootTheme = `(function(){try{var s=localStorage.getItem(${themeKey});var d=s==="dark"||(s!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

async function cookieLang(): Promise<Lang> {
  const value = (await cookies()).get(STORAGE_KEYS.language)?.value;
  return value === "en" ? "en" : "id";
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await cookieLang();
  const description =
    lang === "en"
      ? "Portfolio of Ztimeto, design engineer in Bandung. Fast web products, calm interfaces, and AI integrations that get used."
      : "Portofolio Ztimeto, design engineer asal Bandung. Produk web cepat, antarmuka tenang, dan integrasi AI yang siap dipakai.";
  const title = `${profile.name} · ${profile.role[lang]}`;

  return {
    title,
    description,
    authors: [{ name: profile.name, url: profile.github }],
    creator: profile.name,
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_US" : "id_ID",
      title,
      description,
      siteName: profile.name,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAFA",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await cookieLang();

  return (
    <html lang={lang} suppressHydrationWarning className={inter.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootTheme }} />
      </head>
      <body
        suppressHydrationWarning
        className="bg-bg font-sans text-ink antialiased"
      >
        {children}
      </body>
    </html>
  );
}
