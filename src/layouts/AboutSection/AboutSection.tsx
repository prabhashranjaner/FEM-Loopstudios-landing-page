import { Heading2 } from "../../styles/shared";
import {
  ContentStyle,
  ImageWrapperStyle,
  SectionStyle,
} from "./AboutSection.style";

const AboutSection = () => {
  return (
    <SectionStyle>
      <ImageWrapperStyle />

      <ContentStyle>
        <Heading2>The leader in interactive VR</Heading2>
        <p>
          Founded in 2011, Loopstudios has been producing world-class virtual
          reality projects for some of the best companies around the globe. Our
          award-winning creations have transformed businesses through digital
          experiences that bind to their brand.
        </p>
      </ContentStyle>
    </SectionStyle>
  );
};

export default AboutSection;
