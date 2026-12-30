import { en, fa } from "@/dictionary/storybook";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { expect, fn, waitFor } from "storybook/test";
import SearchBox from "./index";

const meta = {
  title: "Shared/SearchBox",
  component: SearchBox,
  parameters: {
    layout: "centered",
    english: { placeholder: en.Header.search },
  },
  args: {
    placeholder: fa.Header.search,
    value: "",
    disabled: false,
    onChange: fn(),
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <div style={{ width: "min(400px, 75vw)" }}>
        <SearchBox
          {...args}
          onChange={(value) => {
            updateArgs({ value });
            args.onChange(value);
          }}
        />
      </div>
    );
  },
} satisfies Meta<typeof SearchBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Persian: Story = { name: "Default" };
export const Filled: Story = {
  args: { value: fa.Storybook.SearchBox.headphones },
  parameters: { english: { value: en.Storybook.SearchBox.headphones } },
};
export const Disabled: Story = { args: { disabled: true } };

export const DisabledFilled: Story = {
  ...Filled,
  args: { ...Filled.args, disabled: true },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("searchbox");
    await expect(input).toBeDisabled();
    await expect(input).not.toHaveValue("");
  },
};

export const LongText: Story = {
  args: {
    value: fa.Storybook.SearchBox.longText,
  },
  parameters: {
    english: {
      value: en.Storybook.SearchBox.longText,
    },
  },
};

export const Focused: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("searchbox");
    await userEvent.click(input);
    await expect(input).toHaveFocus();
  },
};

export const TypeAndClear: Story = {
  play: async ({ canvas, userEvent, globals }) => {
    const input = canvas.getByRole("searchbox");
    const query = globals.locale === "en" ? en.Storybook.SearchBox.query : fa.Storybook.SearchBox.query;
    await userEvent.type(input, query);
    await waitFor(() => expect(input).toHaveValue(query));
    await userEvent.clear(input);
    await waitFor(() => expect(input).toHaveValue(""));
  },
};

export const Mobile: Story = {
  ...LongText,
  globals: { viewport: { value: "phone", isRotated: false } },
};
