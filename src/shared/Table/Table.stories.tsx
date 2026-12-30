import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { expect } from "storybook/test";
import Button from "../Button";
import Table, { type TableColumn } from "./index";

const products = [
  { id: 101, name: "headphones", price: 2450000, stock: 12 },
  { id: 102, name: "mouse", price: 850000, stock: 0 },
  { id: 103, name: "keyboard", price: 3200000, stock: 5 },
];

type Product = (typeof products)[number] & { model?: number };

const samples = {
  ready: products,
  empty: [],
  loading: products,
  single: products.slice(0, 1),
  many: Array.from({ length: 100 }, (_, i) => {
    const product = products[i % products.length];
    return {
      ...product,
      id: i + 1,
      model: i + 1,
    };
  }),
  long: [
    {
      ...products[0],
      name: "longName",
    },
    ...products.slice(1),
  ],
};

function SaveButton() {
  const t = useTranslations("Storybook.Table");
  const [saved, setSaved] = useState(false);
  return (
    <Button variant="secondary" onClick={() => setSaved(!saved)}>
      {t(saved ? "unsave" : "save")}
    </Button>
  );
}

function ProductTable({
  state,
  showStatus,
  showActions,
}: {
  state: keyof typeof samples;
  showStatus: boolean;
  showActions: boolean;
}) {
  const t = useTranslations("Storybook.Table");
  const productsText = useTranslations("Products");
  const numbers = useFormatter();
  const columns: TableColumn<Product>[] = [
    {
      id: "name",
      header: productsText("product"),
      render: (row) => {
        const name = t(row.name);
        return (
          <strong>
            {row.model ? t("model", { name, number: numbers.number(row.model) }) : name}
          </strong>
        );
      },
    },
    {
      id: "stock",
      header: t("stock"),
      align: "center",
      render: (row) => numbers.number(row.stock),
    },
    {
      id: "price",
      header: t("price"),
      align: "end",
      render: (row) => <bdi>{numbers.number(row.price)}</bdi>,
    },
  ];

  if (showStatus) {
    columns.push({
      id: "status",
      header: t("status"),
      align: "center",
      render: ({ stock }) => (
        <span
          style={{
            display: "inline-block",
            whiteSpace: "nowrap",
            padding: "4px 10px",
            borderRadius: 16,
            background: stock ? "#dcfce7" : "#ffe4e6",
            color: stock ? "#166534" : "#9f1239",
          }}
        >
          {t(stock ? "inStock" : "outOfStock")}
        </span>
      ),
    });
  }

  if (showActions) {
    columns.push({
      id: "actions",
      header: t("actions"),
      align: "center",
      render: () => <SaveButton />,
    });
  }

  return (
    <div style={{ width: "min(720px, calc(100vw - 48px))" }}>
      <Table
        caption={t("title")}
        columns={columns}
        rows={samples[state]}
        getRowKey={(row) => row.id}
        emptyMessage={productsText("empty")}
        loading={state === "loading"}
        loadingMessage={productsText("loading")}
      />
    </div>
  );
}

const meta = {
  title: "Shared/Table",
  component: ProductTable,
  parameters: { layout: "centered" },
  args: { state: "ready", showStatus: false, showActions: false },
} satisfies Meta<typeof ProductTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Persian: Story = { name: "Default" };
export const Empty: Story = { args: { state: "empty" } };
export const Loading: Story = { args: { state: "loading" } };
export const SingleRow: Story = { args: { state: "single" } };
export const LongText: Story = { args: { state: "long" } };
export const CustomCells: Story = { args: { showStatus: true } };
export const ManyRows: Story = {
  args: { state: "many" },
  parameters: { layout: "fullscreen" },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("row")).toHaveLength(101);
  },
};
export const Actions: Story = {
  args: { showActions: true },
  play: async ({ canvas, userEvent }) => {
    const [first, second] = canvas.getAllByRole("button");
    const original = first.textContent;
    await userEvent.click(first);
    await expect(first.textContent).not.toBe(original);
    await expect(second.textContent).toBe(original);
    await userEvent.click(first);
    await expect(first.textContent).toBe(original);
  },
};
export const Mobile: Story = {
  args: { showStatus: true, showActions: true },
  parameters: {
    layout: "fullscreen",
  },
  globals: { viewport: { value: "phone", isRotated: false } },
};
