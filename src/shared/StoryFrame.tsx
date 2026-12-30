import type { Decorator } from "@storybook/nextjs-vite";
import styled, { ThemeProvider } from "styled-components";
import { NextIntlClientProvider } from "next-intl";
import { en, fa } from "../dictionary/storybook";
import { darkTheme, lightTheme } from "./Theme/theme";

const Frame = styled.div`
  --content-direction: rtl;
  &[dir="ltr"] {
    --content-direction: ltr;
  }
  background: ${({ theme }) => theme.colors.background};
  padding: 16px;
  &, & * {
    box-sizing: border-box;
  }
`;

export const withStoryFrame: Decorator = (Story, context) => {
  const { globals, parameters, args, initialArgs } = context;
  const locale = globals.locale === "en" ? "en" : "fa";
  const theme = globals.theme === "light" ? lightTheme : darkTheme;
  const localized = { ...args };
  if (locale === "en") {
    for (const [key, value] of Object.entries(parameters.english ?? {})) {
      // Preserve values edited in Controls or by interactive stories.
      if (typeof value !== "string" || args[key] === initialArgs[key]) {
        localized[key] = value;
      }
    }
  }
  return (
    <NextIntlClientProvider locale={locale} messages={locale === "fa" ? fa : en} timeZone="Asia/Tehran">
      <ThemeProvider theme={theme}>
        <Frame lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}>
          <div style={{ width: parameters.frameWidth, maxWidth: "100%" }}>
            <Story key={locale} args={localized} />
          </div>
        </Frame>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
};
