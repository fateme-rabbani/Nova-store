"use client";

import { useId, useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Container, ErrorText, Field, Label, FieldWrapper, Toggle } from "./styles";

type InputProps = ComponentProps<"input"> & {
  label?: string;
  error?: string;
  passwordToggleLabel?: string;
};

export default function Input({
  label, error, id, type = "text", passwordToggleLabel, ...props
}: InputProps) {
  const [visible, setVisible] = useState(false);
  const toggle = type === "password" && passwordToggleLabel;
  const Icon = visible ? EyeOff : Eye;
  const ltr = ["tel", "email", "number", "url"].includes(type);
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const description = [props["aria-describedby"], error && errorId]
    .filter(Boolean)
    .join(" ");

  return (
    <Container>
      {label && <Label htmlFor={inputId}>{label}</Label>}
      <FieldWrapper>
        <Field
          {...props}
          type={toggle && visible ? "text" : type}
          dir={props.dir ?? (ltr ? "ltr" : undefined)}
          id={inputId}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={description || undefined}
        />
        {toggle && (
          <Toggle
            type="button"
            aria-label={passwordToggleLabel}
            aria-pressed={visible}
            aria-controls={inputId}
            disabled={props.disabled}
            onClick={() => setVisible((current) => !current)}
          >
            <Icon size={18} aria-hidden="true" />
          </Toggle>
        )}
      </FieldWrapper>
      {error && <ErrorText id={errorId} role="alert">{error}</ErrorText>}
    </Container>
  );
}
