import type { Metadata } from "next";
import { ReactNode, Suspense } from "react";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/utils/routing";
import StyledComponentsRegistry from "@/shared/StyledComponentsRegistry";
import AppThemeProvider from "@/context/ThemeContext";
import Header from "@/shared/Header";
import Footer from "@/shared/Footer";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;

  return (
    <html lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}>
      <body>
        <StyledComponentsRegistry>
          <NextIntlClientProvider>
            <AppThemeProvider>
              <Suspense fallback={<div style={{ minHeight: 80 }} />}>
                <Header />
              </Suspense>
              {children}
              <Footer />
            </AppThemeProvider>
          </NextIntlClientProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
