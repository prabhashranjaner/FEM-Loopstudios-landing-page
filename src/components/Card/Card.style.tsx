import styled from "styled-components";
import { ImageWrapper } from "../../styles/shared";
import media from "../../styles/media";

export const CardElStyle = styled.div`
  position: relative;
  display: flex;
  align-items: flex-end;
  width: 100%;
  height: 150px;
  padding: 2.4rem;

  ${media.tablet} {
    width: 100%;
    height: 350px;
  }

  ${media.laptop} {
    width: 100%;
    height: 420px;
  }
`;

export const MobileImageWrapperStyle = styled(ImageWrapper)`
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  ${media.tablet} {
    display: none;
  }
`;

export const DesktopImageWrapperStyle = styled(ImageWrapper)`
  display: none;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: all 2s;
  }

  ${media.tablet} {
    display: block;
  }

  &:hover img {
    transform: scale(1.3);
  }
`;

export const CardTextStyle = styled.div`
  position: relative;
  z-index: 10;
  width: 60%;
  h3 {
    font-size: 2.8rem;
    text-transform: uppercase;
    color: var(--col-light);
  }
`;
