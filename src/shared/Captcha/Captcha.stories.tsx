import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { expect, fn } from "storybook/test";
import Captcha, { type CaptchaProps } from "./index";

const codes = ["58241", "30769", "81425", "49672"];

function SampleImage({ code }: { code: string }) {
  const t = useTranslations("Captcha");
  return (
    <svg
      role="img"
      aria-label={t("image")}
      viewBox="0 0 220 64"
      direction="ltr"
    >
      <rect width="220" height="64" fill="#e5edf7" />
      <path d="M0 54 Q100 -24 220 40 M0 10 Q118 90 220 12" stroke="#85a3bd" fill="none" />
      {code.split("").map((digit, i) => (
        <text
          key={i}
          transform={`translate(${30 + i * 40} ${44 + (i % 2) * 5}) rotate(${i % 2 ? 12 : -10})`}
          textAnchor="middle"
          fontFamily="monospace"
          fontWeight="bold"
          fontSize="38"
          fill={i % 2 ? "#315a86" : "#172740"}
        >
          {digit}
        </text>
      ))}
    </svg>
  );
}

function Demo(props: CaptchaProps) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState(props.value);
  const [status, setStatus] = useState(props.status);

  return (
    <Captcha
      {...props}
      image={<SampleImage code={codes[index]} />}
      value={value}
      status={status}
      onRefresh={() => {
        setIndex((current) => (current + 1) % codes.length);
        setStatus("default");
        props.onRefresh();
      }}
      onChange={(digits) => {
        setValue(digits);
        setStatus("default");
        props.onChange(digits);
      }}
      onBlur={() => {
        if (status === "expired") return;
        setStatus(!value ? "required" : value === codes[index] ? "valid" : "wrong");
      }}
    />
  );
}

const meta = {
  title: "Shared/Captcha",
  component: Captcha,
  parameters: { layout: "centered", frameWidth: "min(290px, 80vw)" },
  args: {
    status: "default",
    value: "",
    image: null,
    onChange: fn(),
    onRefresh: fn(),
  },
  argTypes: { image: { control: false } },
  render: (args) => <Demo key={args.status + args.value} {...args} />,
} satisfies Meta<typeof Captcha>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Persian: Story = { name: "Default" };
export const WithError: Story = {
  args: { status: "wrong", value: "12345" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toBeVisible();
    await expect(canvas.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  },
};
export const Required: Story = { args: { status: "required" } };
export const Expired: Story = { args: { status: "expired" } };
export const Loading: Story = { args: { status: "loading" } };
export const LoadError: Story = { args: { status: "failed" } };
export const Disabled: Story = { args: { disabled: true } };
export const Valid: Story = { args: { status: "valid", value: codes[0] } };

export const Mobile: Story = {
  ...WithError,
  globals: { viewport: { value: "phone", isRotated: false } },
};
