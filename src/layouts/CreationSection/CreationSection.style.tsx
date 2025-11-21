import styled from "styled-components";
import { Section } from "../../styles/shared";
import media from "../../styles/media";

export const SectionElStyle = styled(Section)`
  padding-block: 3rem 10rem;
  ${media.tablet} {
    padding-block: 3rem;
  }

  ${media.laptop} {
    padding-block: 5rem;
  }
`;

export const SectionHeaderStyle = styled.div`
  text-align: center;

  ${media.tablet} {
    display: flex;
    justify-content: space-between;
    align-items: center;

    h2 {
      margin-bottom: 0;
    }
  }
`;

export const ButtonWrapperStyle = styled.div`
  display: none;

  ${media.tablet} {
    display: block;
  }
`;
export const GridStyle = styled.div`
  margin-top: 5rem;
  display: grid;
  justify-content: center;
  grid-template-columns: 1fr;
  gap: 2.8rem;
  width: 100%;

  ${media.mobile} {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  }

  ${media.tablet} {
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 2rem;
  }

  ${media.laptop} {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 2.4rem;
  }
`;

export const SectionFooterStyle = styled.div`
  text-align: center;
  margin-top: 3.4rem;

  ${media.tablet} {
    display: none;
  }
`;
