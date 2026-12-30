"use client";

import type { ReactNode } from "react";
import { RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import Input from "../Input";
import { Challenge, Notice, Panel, Refresh } from "./styles";

export type CaptchaProps = {
  image: ReactNode;
  value: string;
  onChange: (digits: string) => void;
  onRefresh: () => void;
  onBlur?: () => void;
  name?: string;
  maxLength?: number;
  disabled?: boolean;
  status?: "default" | "wrong" | "required" | "expired" | "loading" | "failed" | "valid";
};

export default function Captcha({
  image,
  value,
  onChange,
  onRefresh,
  onBlur,
  name,
  maxLength = 5,
  disabled = false,
  status = "default",
}: CaptchaProps) {
  const t = useTranslations("Captcha");
  const locked = disabled || status === "loading";
  const error = status === "wrong" || status === "required" || status === "expired"
    ? t(status)
    : undefined;

  return (
    <Panel>
      <Challenge>
        {status === "loading" ? (
          <Notice role="status">{t("loading")}</Notice>
        ) : status === "failed" ? (
          <Notice role="alert">{t("failed")}</Notice>
        ) : image}
        <Refresh
          type="button"
          disabled={locked}
          aria-label={t("refresh")}
          title={t("refresh")}
          onClick={() => {
            onChange("");
            onRefresh();
          }}
        >
          <RefreshCw size={20} aria-hidden />
        </Refresh>
      </Challenge>
      <Input
        name={name}
        label={t("label")}
        placeholder={t("placeholder")}
        inputMode="numeric"
        autoComplete="off"
        maxLength={maxLength}
        dir={value ? "ltr" : undefined}
        value={value}
        error={error}
        disabled={locked || status === "failed"}
        readOnly={status === "expired"}
        onChange={({ target }) => {
          const digits = target.value
            .replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) & 15))
            .replace(/\D/g, "");
          onChange(digits);
        }}
        onBlur={onBlur}
      />
      {status === "valid" && <Notice role="status">{t("valid")}</Notice>}
    </Panel>
  );
}
