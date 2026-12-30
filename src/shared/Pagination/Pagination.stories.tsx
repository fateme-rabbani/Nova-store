import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { useTranslations } from "next-intl";
import { expect, fn, waitFor } from "storybook/test";
import styled from "styled-components";
import en from "@/dictionary/en.json";
import fa from "@/dictionary/fa.json";
import Pagination from "./index";

const Note = styled.p`
  color: ${({ theme }) => theme.colors.text};
`;

const meta = {
  title: "Shared/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
    english: { previousLabel: en.Products.previous, nextLabel: en.Products.next },
  },
  args: {
    previousLabel: fa.Products.previous,
    nextLabel: fa.Products.next,
    currentPage: 3,
    totalPages: 5,
    onPageChange: fn(),
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    const t = useTranslations("Storybook.Pagination");
    return (
      <>
        {args.totalPages <= 1 && (
          <Note>{t("hidden")}</Note>
        )}
        <Pagination
          {...args}
          onPageChange={(currentPage) => {
            updateArgs({ currentPage });
            args.onPageChange(currentPage);
          }}
        />
      </>
    );
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Persian: Story = { name: "Default" };
export const First: Story = { args: { currentPage: 1 } };
export const Last: Story = { args: { currentPage: 5 } };

export const SinglePage: Story = {
  args: { currentPage: 1, totalPages: 1 },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("navigation")).not.toBeInTheDocument();
  },
};

export const Empty: Story = {
  args: { currentPage: 1, totalPages: 0 },
  play: SinglePage.play,
};

export const TwoPages: Story = {
  args: { currentPage: 1, totalPages: 2 },
};

export const Mobile: Story = {
  args: { currentPage: 4, totalPages: 8 },
  parameters: {
    layout: "fullscreen",
  },
  globals: { viewport: { value: "phone", isRotated: false } },
};

export const Navigation: Story = {
  args: { currentPage: 1, totalPages: 3 },
  play: async ({ canvas, userEvent }) => {
    const [previous, first, second, third, next] = canvas.getAllByRole("button");
    await expect(previous).toBeDisabled();
    await userEvent.click(next);
    await waitFor(() => expect(second).toHaveClass("active"));
    await userEvent.click(third);
    await waitFor(() => expect(next).toBeDisabled());
    await userEvent.click(previous);
    await waitFor(() => expect(second).toHaveClass("active"));
    await userEvent.click(first);
    await waitFor(() => expect(previous).toBeDisabled());
  },
};
