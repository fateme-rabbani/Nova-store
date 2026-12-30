import { en, fa } from "@/dictionary/storybook";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { expect, fn, waitFor } from "storybook/test";
import NumberRange from "./index";

const meta = {
  title: "Shared/NumberRange",
  component: NumberRange,
  parameters: {
    layout: "centered",
    frameWidth: "min(400px, calc(100vw - 64px))",
    english: {
      fromLabel: en.Storybook.NumberRange.from,
      toLabel: en.Storybook.NumberRange.to,
      orderError: en.Storybook.NumberRange.orderError,
    },
  },
  args: {
    fromLabel: fa.Storybook.NumberRange.from,
    toLabel: fa.Storybook.NumberRange.to,
    orderError: fa.Storybook.NumberRange.orderError,
    min: 0,
    max: 1000000,
    value: { from: 100, to: 500 },
    onChange: fn(),
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <NumberRange
        {...args}
        onChange={(value) => {
          updateArgs({ value });
          args.onChange(value);
        }}
      />
    );
  },
} satisfies Meta<typeof NumberRange>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Persian: Story = { name: "Default" };

export const Empty: Story = {
  args: { value: { from: null, to: null } },
};

export const Reversed: Story = {
  args: { value: { from: 500, to: 100 } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toBeVisible();
    await expect(canvas.getAllByRole("spinbutton")[1]).toBeInvalid();
  },
};

export const FromOnly: Story = {
  args: { value: { from: 100, to: null } },
};

export const ToOnly: Story = {
  args: { value: { from: null, to: 500 } },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    for (const field of canvas.getAllByRole("spinbutton")) {
      await expect(field).toBeDisabled();
    }
  },
};

export const Decimal: Story = {
  args: { step: 0.25, value: { from: 1.25, to: 4.75 } },
};

export const Negative: Story = {
  args: { min: -100, max: 100, value: { from: -20, to: 10 } },
};

export const Equal: Story = {
  args: { value: { from: 0, to: 0 } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
    for (const field of canvas.getAllByRole("spinbutton")) {
      await expect(field).toHaveValue(0);
    }
  },
};

export const Boundaries: Story = {
  args: { min: 0, max: 100, step: 1, value: { from: 0, to: 100 } },
  play: async ({ canvas }) => {
    for (const field of canvas.getAllByRole("spinbutton")) {
      await expect(field).toBeValid();
    }
  },
};

export const OutOfBounds: Story = {
  args: { min: 0, max: 100, value: { from: -1, to: 101 } },
  play: async ({ canvas }) => {
    for (const field of canvas.getAllByRole("spinbutton")) {
      await expect(field).toBeInvalid();
    }
  },
};

export const CorrectError: Story = {
  args: { value: { from: 5, to: 2 } },
  play: async ({ canvas, userEvent }) => {
    const [from, to] = canvas.getAllByRole("spinbutton");
    await expect(canvas.getByRole("alert")).toBeVisible();
    await userEvent.clear(to);
    await waitFor(() => expect(to).toHaveValue(null));
    await userEvent.type(to, "8");
    await waitFor(() => expect(to).toHaveValue(8));
    await expect(from).toHaveValue(5);
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
  },
};

export const Mobile: Story = {
  ...Reversed,
  globals: { viewport: { value: "phone", isRotated: false } },
};
