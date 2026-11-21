"use client";

import styled from "styled-components";

export const Container = styled.article`
  max-width: 1200px;
  margin: auto;
  padding: 32px 16px;
  display: grid;
  gap: 24px;
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const Picture = styled.div`
  position: relative;
  min-height: 250px;
  background: ${({ theme }) => theme.colors.white};
  border-radius: 12px;
  img {
    object-fit: contain;
  }
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  h1 {
    font-size: 24px;
  }
`;
