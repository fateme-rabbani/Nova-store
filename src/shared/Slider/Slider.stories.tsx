import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import desktop from "@/assets/Images/Headdesk.png";
import mobile from "@/assets/Images/Headphones.png";
import Slider from "./index";

const banner = { desktop, mobile };

function sampleBanner(background: string, accent: string) {
  function image(width: number, height: number) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="100%" height="100%" fill="${background}"/>
      <g fill="none" stroke="${accent}" stroke-width="36" opacity=".35">
        <circle cx="50%" cy="100%" r="100"/>
        <circle cx="50%" cy="100%" r="180"/>
        <circle cx="50%" cy="100%" r="260"/>
      </g>
    </svg>`;
    return { src: `data:image/svg+xml,${encodeURIComponent(svg)}`, width, height };
  }
  return { desktop: image(1440, 480), mobile: image(480, 640) };
}

const slides = [
  banner,
  sampleBanner("#d4eceb", "#65b6ac"),
  sampleBanner("#ede5ff", "#ac93ed"),
];

const meta = {
  title: "Shared/Slider",
  component: Slider,
  parameters: {
    layout: "fullscreen",
  },
  args: { images: slides },
  argTypes: { images: { control: false } },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Persian: Story = { name: "Default" };
export const Single: Story = {
  args: { images: [banner] },
};

export const Empty: Story = {
  args: { images: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("heading")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const ManySlides: Story = {
  args: { images: [...slides, ...slides, ...slides] },
};

export const Mobile: Story = {
  globals: { viewport: { value: "phone", isRotated: false } },
};

export const Tablet: Story = {
  globals: { viewport: { value: "tablet", isRotated: false } },
};

export const Desktop: Story = {
  globals: { viewport: { value: "desktop", isRotated: false } },
};

export const Navigation: Story = {
  play: async ({ canvas, userEvent }) => {
    const dots = canvas.getAllByTitle(/.+/);
    const headings = canvas.getAllByRole("heading");
    await expect(dots).toHaveLength(slides.length);
    const start = headings[0].getBoundingClientRect().left;
    for (const index of [1, 2, 0]) {
      await userEvent.click(dots[index]);
      await waitFor(() => {
        const left = headings[index].getBoundingClientRect().left;
        expect(Math.abs(left - start)).toBeLessThan(1);
      });
    }
  },
};
