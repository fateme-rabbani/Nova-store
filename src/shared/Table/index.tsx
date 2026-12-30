"use client";

import type { Key, ReactNode } from "react";
import { ScrollArea, Grid, Message } from "./styles";

export type TableColumn<Row> = {
  id: string;
  header: ReactNode;
  render: (row: Row) => ReactNode;
  align?: "start" | "center" | "end";
};

export type TableProps<Row> = {
  caption: string;
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  getRowKey: (row: Row) => Key;
  emptyMessage: ReactNode;
  loading?: boolean;
  loadingMessage?: ReactNode;
};

export default function Table<Row>({
  caption,
  columns,
  rows,
  getRowKey,
  emptyMessage,
  loading = false,
  loadingMessage = "…",
}: TableProps<Row>) {
  return (
    <ScrollArea role="region" aria-label={caption} tabIndex={0}>
      <Grid aria-busy={loading}>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map(({ id, header, align }) => (
              <th key={id} scope="col" style={{ textAlign: align }}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading || rows.length === 0 ? (
            <tr>
              <Message colSpan={columns.length}>
                <span role="status">{loading ? loadingMessage : emptyMessage}</span>
              </Message>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={getRowKey(row)}>
                {columns.map(({ id, render, align }) => (
                  <td key={id} style={{ textAlign: align }}>
                    {render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </Grid>
    </ScrollArea>
  );
}
