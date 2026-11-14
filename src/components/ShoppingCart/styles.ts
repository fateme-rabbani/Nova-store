import styled from "styled-components";

export const Container = styled.section`
  max-width: 1200px;
  min-height: 50vh;
  margin-inline: auto;
  padding: 32px 16px;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
`;

export const Content = styled.div`
  display: grid;
  gap: 24px;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr);
    align-items: start;
  }
`;

export const List = styled.div`
  display: grid;
  gap: 16px;
`;

export const Card = styled.article`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.contentBackground};
`;

export const ImageBox = styled.div`
  position: relative;
  width: 80px;
  flex-shrink: 0;
  height: 96px;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.white};

  img {
    object-fit: contain;
  }

  @media (min-width: 600px) {
    width: 96px;
  }
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-wrap: anywhere;

  h2 {
    font-size: 15px;
    line-height: 1.7;
  }
  > span {
    font-weight: 700;
  }
`;

export const Buttons = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;

  button {
    width: 40px;
    height: 40px;
  }
`;

export const TotalBox = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.contentBackground};

  h2 {
    font-size: 20px;
  }

  p {
    display: flex;
    justify-content: space-between;
    gap: 16px;
  }
  a {
    color: ${({ theme }) => theme.colors.secondary500};
  }
`;

export const EmptyBox = styled.div`
  display: grid;
  gap: 20px;
  justify-items: center;
  padding: 64px 16px;

  a {
    color: ${({ theme }) => theme.colors.secondary500};
  }
`;
