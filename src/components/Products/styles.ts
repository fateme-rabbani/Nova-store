"use client";

import styled from "styled-components";

export const Container = styled.section`
  max-width: 1200px;
  margin-inline: auto;
  padding: 32px 16px;
  scroll-margin-top: 24px;

  h2 {
    margin-bottom: 24px;
    font-size: 24px;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const Message = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 48px 16px;
  text-align: center;
`;

export const Categories = styled.div`
  display: flex;
  gap: 8px;
  padding-bottom: 12px;
`;

export const CategoryButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  min-height: 44px;
  padding: 10px 16px;
  border: 1px solid
    ${({ theme, $active }) =>
      $active ? theme.colors.secondary500 : theme.colors.border};
  border-radius: 24px;
  background: ${({ theme, $active }) =>
    $active ? theme.colors.secondary500 : theme.colors.contentBackground};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.white : theme.colors.text};
  cursor: pointer;
`;

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin: 16px 0 24px;
  font-size: 14px;
`;

export const SortControl = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 100%;

  label {
    flex-shrink: 0;
    white-space: nowrap;
  }

  > div {
    width: 220px;
    min-width: 0;
  }
`;
