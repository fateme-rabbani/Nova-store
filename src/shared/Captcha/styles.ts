import styled from "styled-components";

export const Panel = styled.div`
  display: grid;
  gap: 14px;
  width: 100%;
  box-sizing: border-box;
  padding: 20px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.background};
`;

export const Refresh = styled.button`
  display: grid;
  place-items: center;
  width: 48px;
  border: 0;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.contentBackground};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  &:enabled:hover {
    background: ${({ theme }) => theme.colors.border};
  }
`;

export const Notice = styled.div`
  flex: 1;
  display: grid;
  place-items: center;
  min-height: 56px;
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.contentBackground};
`;

export const Challenge = styled.div`
  display: flex;
  gap: 10px;
  align-items: stretch;

  > :first-child {
    flex: 1;
    min-width: 0;
    border-radius: 8px;
  }
`;
