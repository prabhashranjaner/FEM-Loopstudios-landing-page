import styled from "styled-components";
import { Wrapper } from "../../styles/shared";
import media from "../../styles/media";

export const FooterElStyle = styled.footer`
  position: relative;
  background-color: var(--col-dark);
`;

export const FooterWraperStyle = styled(Wrapper)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6rem;
  padding: 8rem 6rem;

  ${media.tablet} {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }
`;

export const LeftSideStyle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3.6rem;

  ${media.tablet} {
    gap: 2.4rem;
  }
`;

export const RightSideStyle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3.2rem;

  p {
    font-size: 1.8rem;
  }

  ${media.tablet} {
    align-items: flex-end;
  }
`;

export const IconsStyle = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;

  svg {
    cursor: pointer;
  }

  ${media.tablet} {
    svg {
      position: relative;

      &::after {
        content: "";
        display: inline-block;
        position: absolute;
        bottom: -5px;
        left: 0;
        height: 3px;
        width: 0;
        transition: all 0.5s;
        background-color: white;
      }

      &:hover::after {
        width: 100%;
      }
    }
  }
`;

export const CreditStyle = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  display: none;
  text-align: center;

  transform: translateX(-50%);
  font-size: 1.6rem;
  color: var(--col-primary);
  font-weight: 700;

  a {
    color: var(--col-light);
    font-size: 1.6rem;
  }

  ${media.tablet} {
    display: block;
  }
`;

export const FooterListStyle = styled.ul`
  color: var(--col-light);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;

  li {
    font-size: 1.8rem;
    cursor: pointer;
  }

  ${media.tablet} {
    flex-direction: row;

    li {
      position: relative;

      &::after {
        content: "";
        position: absolute;
        bottom: -5px;
        left: 0;
        width: 0;
        height: 3px;
        background-color: white;
        transition: all 0.5s;
      }

      &:hover::after {
        width: 100%;
      }
    }
  }
`;
