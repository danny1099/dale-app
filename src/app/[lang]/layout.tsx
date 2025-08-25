import type { Metadata } from "next";
import { globalFont } from "@/config/fonts";
import { I18nProvider, ThemeProvider, TrpcProvider } from "@/lib/providers";
import "@/globals.css";

interface RootLayoutProps extends Children {
  params: Promise<{ lang: string }>;
}

export default async function RootLayout({ children, params }: Readonly<RootLayoutProps>) {
  const { lang } = await params;

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`${globalFont.className} antialiased`}>
        <I18nProvider>
          <ThemeProvider>
            <TrpcProvider>{children}</TrpcProvider>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  title: "DALE",
  description: "Started kit DALE App with Next.js and TRPC",
};
