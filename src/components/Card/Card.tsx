import type { DataType } from "../../layouts/CreationSection/CreationSection";
import {
  CardElStyle,
  CardTextStyle,
  DesktopImageWrapperStyle,
  MobileImageWrapperStyle,
} from "./Card.style";

const Card = ({ data }: { data: DataType }) => {
  return (
    <CardElStyle>
      <MobileImageWrapperStyle>
        <img
          alt="mobile-background"
          src={`/images/mobile/image-${data.image}.jpg`}
        />
      </MobileImageWrapperStyle>
      <DesktopImageWrapperStyle>
        <img
          alt="mobile-background"
          src={`/images/desktop/image-${data.image}.jpg`}
        />
      </DesktopImageWrapperStyle>
      <CardTextStyle>
        <h3>{data.title}</h3>
      </CardTextStyle>
    </CardElStyle>
  );
};

export default Card;
