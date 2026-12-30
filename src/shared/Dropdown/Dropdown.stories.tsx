import { en, fa } from "@/dictionary/storybook";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { expect, fn, waitFor } from "storybook/test";
import { ProductSort } from "@/types/enums/product";
import Dropdown from "./index";

function sortArgs(messages: typeof fa.Products | typeof en.Products) {
  return {
    label: messages.sortLabel,
    options: Object.values(ProductSort).map((value) => ({
      value,
      label: messages.sort[value],
    })),
  };
}

const meta = {
  title: "Shared/Dropdown",
  component: Dropdown,
  parameters: {
    layout: "centered",
    frameWidth: 280,
    english: { ...sortArgs(en.Products), placeholder: en.Storybook.Dropdown.placeholder },
  },
  args: {
    id: "product-sort",
    ...sortArgs(fa.Products),
    placeholder: fa.Storybook.Dropdown.placeholder,
    defaultValue: "",
    onChange: fn(),
    onBlur: fn(),
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { disabled: true },
};

export const WithError: Story = {
  args: { error: fa.Storybook.Dropdown.error },
  parameters: { english: { error: en.Storybook.Dropdown.error } },
};

export const Selected: Story = {
  args: { defaultValue: ProductSort.PriceAscending },
};

export const Empty: Story = {
  args: { options: [], placeholder: fa.Storybook.Dropdown.empty, disabled: true },
  parameters: { english: { options: [], placeholder: en.Storybook.Dropdown.empty } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toBeDisabled();
    await expect(canvas.getAllByRole("option")).toHaveLength(1);
  },
};

export const WithoutLabel: Story = {
  render: ({ label, ...args }) => (
    <>
      <label htmlFor={args.id} style={{ position: "absolute", clipPath: "inset(50%)" }}>
        {label}
      </label>
      <Dropdown {...args} />
    </>
  ),
};

export const WithoutPlaceholder: Story = {
  args: { defaultValue: ProductSort.Default },
  render: (args) => <Dropdown {...args} placeholder={undefined} />,
};

export const Required: Story = {
  args: { required: true, label: fa.Storybook.Dropdown.required },
  parameters: { english: { label: en.Storybook.Dropdown.required } },
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox");
    await expect(select).toBeRequired();
    await expect(select).toBeInvalid();
  },
};

export const Controlled: Story = {
  args: { value: ProductSort.Default, defaultValue: undefined },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <Dropdown
        {...args}
        onChange={(event) => {
          updateArgs({ value: event.target.value });
          args.onChange?.(event);
        }}
      />
    );
  },
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole("combobox");
    await userEvent.selectOptions(select, ProductSort.PriceDescending);
    await waitFor(() => expect(select).toHaveValue(ProductSort.PriceDescending));
  },
};

export const Mobile: Story = {
  ...WithError,
  globals: { viewport: { value: "phone", isRotated: false } },
};
