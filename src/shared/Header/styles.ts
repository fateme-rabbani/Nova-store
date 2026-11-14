import styled from "styled-components";

export const Container = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background: ${({ theme }) => theme.colors.contentBackground};
`;

export const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 8px;
  max-width: 1200px;
  margin-inline: auto;
  padding: 12px;
  direction: ltr;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 480px 1fr;
    gap: 24px;
    padding: 16px 24px;
  }
`;

export const IconButton = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
`;

export const CartCount = styled.span`
  position: absolute;
  top: 0;
  right: 0;
  display: grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding-inline: 4px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.secondary500};
  color: ${({ theme }) => theme.colors.white};
  font-size: 10px;
  font-weight: 700;
`;

export const MobileMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px 16px;

  > a {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 44px;
    height: 44px;
  }

  @media (min-width: 1024px) {
    display: none;
  }
`;

export const MenuButton = styled(IconButton)`
  justify-self: start;

  @media (min-width: 1024px) {
    display: none;
  }
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
`;

export const SearchContainer = styled.div`
  display: none;
  min-width: 0;

  @media (min-width: 1024px) {
    display: block;
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;

  @media (min-width: 1024px) {
    gap: 8px;
  }
`;

export const Language = styled.div`
  display: none;

  @media (min-width: 1024px) {
    display: block;
  }

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
  }
`;
