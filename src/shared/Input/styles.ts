import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: start;
  color: ${({ theme }) => theme.colors.text};
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
`;

export const FieldWrapper = styled.div`
  position: relative;
`;

export const Toggle = styled.button`
  position: absolute;
  inset-inline-end: 0;
  inset-block: 0;
  width: 44px;
  display: grid;
  place-items: center;
  color: inherit;
  background: transparent;
  border: none;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Field = styled.input`
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  &:has(+ button) {
    padding-inline: 44px;
  }
  font: inherit;
  text-align: start;
  color: inherit;
  background: ${({ theme }) => theme.colors.contentBackground};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;

  &::placeholder {
    color: inherit;
    opacity: 0.7;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.info500};
    outline-offset: 2px;
  }

  &[aria-invalid="true"] {
    border-color: ${({ theme }) => theme.colors.negative500};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const ErrorText = styled.span`
  color: ${({ theme }) => theme.mode === "dark" ? "#ffa6ac" : theme.colors.negative700};
  font-size: 12px;
`;
