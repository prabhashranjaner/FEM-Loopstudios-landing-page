import styled from "styled-components";
import media from "../../styles/media";

export const LogoWrapperStyle = styled.div`
  position: relative;
  height: 4rem;
  width: 160px;

  ${media.tablet} {
    width: 140px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;
