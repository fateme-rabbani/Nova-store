import { en, fa } from "@/dictionary/storybook";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Input from "./index";

const faInput = fa.Storybook.Input;
const enInput = en.Storybook.Input;

const meta = {
  title: "Shared/Input",
  component: Input,
  args: { type: "text" },
  parameters: {
    layout: "centered",
    frameWidth: 280,
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: faInput.firstName, placeholder: faInput.nameHint },
  parameters: { english: { label: enInput.firstName, placeholder: enInput.nameHint } },
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true, defaultValue: faInput.sampleName },
  parameters: { english: { label: enInput.firstName, placeholder: enInput.nameHint, defaultValue: enInput.sampleName } },
};

export const WithError: Story = {
  args: { ...Default.args, required: true, error: faInput.required },
  parameters: { english: { label: enInput.firstName, placeholder: enInput.nameHint, error: enInput.required } },
};

export const Password: Story = {
  args: {
    label: faInput.password,
    type: "password",
    autoComplete: "current-password",
    passwordToggleLabel: faInput.showPassword,
  },
  parameters: { english: { label: enInput.password, passwordToggleLabel: enInput.showPassword } },
};

export const Phone: Story = {
  args: {
    label: faInput.phone,
    type: "tel",
    autoComplete: "tel",
    placeholder: faInput.phoneHint,
  },
  parameters: { english: { label: enInput.phone, placeholder: enInput.phoneHint } },
};

export const Number: Story = {
  args: {
    label: faInput.quantity,
    type: "number",
    min: 1,
    step: 1,
    inputMode: "numeric",
    defaultValue: 1,
  },
  parameters: { english: { label: enInput.quantity } },
};

export const Email: Story = {
  args: {
    label: faInput.email,
    type: "email",
    autoComplete: "email",
    placeholder: "name@example.com",
  },
  parameters: { english: { label: enInput.email } },
};

export const Mobile: Story = {
  ...Password,
  globals: { viewport: { value: "phone", isRotated: false } },
};
