"use client";

import Input from "../Input";
import { Fields } from "./styles";

export type NumberRangeValue = {
  from: number | null;
  to: number | null;
};

type NumberRangeProps = {
  value: NumberRangeValue;
  onChange: (value: NumberRangeValue) => void;
  fromLabel: string;
  toLabel: string;
  orderError?: string;
  min?: number;
  max?: number;
  step?: number | "any";
  disabled?: boolean;
};

export default function NumberRange({
  value,
  onChange,
  fromLabel,
  toLabel,
  orderError,
  min,
  max,
  step = "any",
  disabled,
}: NumberRangeProps) {
  const { from, to } = value;
  const reversed = from !== null && to !== null && from > to;

  return (
    <Fields>
      <Input
        type="number"
        label={fromLabel}
        value={from ?? ""}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onChange={({ target }) =>
          onChange({ from: target.value === "" ? null : target.valueAsNumber, to })
        }
      />
      <Input
        type="number"
        label={toLabel}
        value={to ?? ""}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        aria-invalid={reversed || undefined}
        error={reversed ? orderError : undefined}
        onChange={({ target }) =>
          onChange({ from, to: target.value === "" ? null : target.valueAsNumber })
        }
      />
    </Fields>
  );
}
