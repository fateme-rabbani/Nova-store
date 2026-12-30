import styled from "styled-components";

export const ScrollArea = styled.div`
  max-width: 100%;
  overflow-x: auto;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.contentBackground};
  color: ${({ theme }) => theme.colors.text};

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.info500};
    outline-offset: 2px;
  }
`;

export const Grid = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  font-variant-numeric: tabular-nums;

  caption, th, td {
    padding: 14px 18px;
    text-align: start;
  }

  caption {
    font-size: 18px;
    font-weight: 700;
  }

  th {
    background: ${({ theme }) => theme.colors.background};
    white-space: nowrap;
  }

  td {
    border-top: 1px solid ${({ theme }) => theme.colors.border};
  }

  tbody tr:hover {
    background: ${({ theme }) => theme.colors.background};
  }
`;

export const Message = styled.td`
  && {
    height: 96px;
    text-align: center;
  }
`;
