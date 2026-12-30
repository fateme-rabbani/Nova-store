import type { Preview } from "@storybook/nextjs-vite";
import { en, fa } from "../src/dictionary/storybook";
import { withStoryFrame } from "../src/shared/StoryFrame";

const preview = {
  parameters: {
    viewport: {
      options: {
        phone: { name: "Phone", styles: { width: "390px", height: "844px" } },
        tablet: { name: "Tablet", styles: { width: "820px", height: "1180px" } },
        desktop: { name: "Desktop", styles: { width: "1440px", height: "900px" } },
      },
    },
  },
  globalTypes: {
    locale: {
      description: "Language and direction",
      toolbar: {
        icon: "globe",
        dynamicTitle: true,
        items: [
          { value: "fa", title: fa.Storybook.Toolbar.language },
          { value: "en", title: en.Storybook.Toolbar.language },
        ],
      },
    },
    theme: {
      description: "Theme",
      toolbar: {
        icon: "paintbrush",
        dynamicTitle: true,
        items: [
          { value: "dark", title: "Dark" },
          { value: "light", title: "Light" },
        ],
      },
    },
  },
  initialGlobals: { locale: "fa", theme: "dark" },
  decorators: [withStoryFrame],
} satisfies Preview;

export default preview;
