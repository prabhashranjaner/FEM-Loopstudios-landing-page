import styled from "styled-components";
import media from "../../styles/media";

export const ListElStyle = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 3rem;

  ${media.tablet} {
    flex-direction: row;
    gap: 2rem;
  }

  ${media.laptop} {
    gap: 2.8rem;
  }
`;

export const ItemElStyle = styled.li`
  transition: all 0.5s;
  font-family: var(--font-secondary);
  font-weight: 300;
  font-size: 2.8rem;
  cursor: pointer;
  color: var(--col-light);
  text-transform: uppercase;

  ${media.tablet} {
    position: relative;
    text-transform: capitalize;
    font-size: 1.8rem;
    font-family: var(--font-primary);
    font-weight: 400;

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

    &:hover {
      &::after {
        width: 100%;
      }
    }
  }
`;
