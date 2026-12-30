import { en, fa } from "@/dictionary/storybook";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ArrowLeft, ArrowRight, ShoppingCart } from "lucide-react";
import { expect, fn } from "storybook/test";
import Button from "./index";

const meta = {
  title: "Shared/Button",
  component: Button,
  parameters: { layout: "centered" },
  args: {
    children: fa.Products.addToCart,
    variant: "primary",
    type: "button",
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    children: { control: "text" },
    leftIcon: { control: false },
    rightIcon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  parameters: { english: { children: en.Products.addToCart } },
};

export const Secondary: Story = {
  args: { variant: "secondary", children: fa.Storybook.Button.cancel },
  parameters: { english: { children: en.Storybook.Button.cancel } },
};

export const Disabled: Story = {
  args: { disabled: true },
  parameters: { english: { children: en.Products.addToCart } },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button");
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const SecondaryDisabled: Story = {
  ...Secondary,
  args: { ...Secondary.args, disabled: true },
  play: Disabled.play,
};

export const RightIcon: Story = {
  args: { leftIcon: <ShoppingCart size={18} aria-hidden /> },
  parameters: {
    english: {
      children: en.Products.addToCart,
      leftIcon: null,
      rightIcon: <ShoppingCart size={18} aria-hidden />,
    },
  },
};

export const LeftIcon: Story = {
  args: { children: fa.Storybook.Button.continue, rightIcon: <ArrowLeft size={18} aria-hidden /> },
  parameters: {
    english: {
      children: en.Storybook.Button.continue,
      leftIcon: <ArrowRight size={18} aria-hidden />,
      rightIcon: null,
    },
  },
};

export const BothIcons: Story = {
  args: {
    ...RightIcon.args,
    ...LeftIcon.args,
    children: fa.Storybook.Button.viewCart,
  },
  parameters: {
    english: { children: en.Storybook.Button.viewCart, rightIcon: <ArrowRight size={18} aria-hidden /> },
  },
};

const onSubmit = fn();

export const Submit: Story = {
  args: { type: "submit", children: fa.Storybook.Button.submit },
  parameters: { english: { children: en.Storybook.Button.submit } },
  render: (args) => (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <Button {...args} />
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    onSubmit.mockClear();
    await userEvent.click(canvas.getByRole("button"));
    await expect(onSubmit).toHaveBeenCalledTimes(1);
  },
};

export const Mobile: Story = {
  ...Primary,
  globals: { viewport: { value: "phone", isRotated: false } },
};
