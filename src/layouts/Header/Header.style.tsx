import styled from "styled-components";
import { Wrapper } from "../../styles/shared";
import media from "../../styles/media";

export const HeaderElStyle = styled.header`
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 100;
  transition: 0.7s;

  &.active {
    background-color: var(--col-dark);
  }
`;

export const HeaderWrapperStyle = styled(Wrapper)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--height-header);
`;

export const DesktopNavigationStyle = styled.nav`
  display: none;
  ${media.tablet} {
    display: block;
  }
`;

export const HamburgerWrapperStyle = styled.div`
  cursor: pointer;
  ${media.tablet} {
    display: none;
  }
`;
