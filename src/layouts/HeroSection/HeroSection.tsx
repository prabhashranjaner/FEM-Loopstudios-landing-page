import {
  ContentStyle,
  HeadingStyle,
  SectionStyle,
  SectionWrapperStyle,
} from "./HeroSection.style";

const HeroSection = () => {
  return (
    <SectionStyle>
      <SectionWrapperStyle>
        <ContentStyle>
          <HeadingStyle>
            Immersive <span>Experiences</span>{" "}
            <span>
              That <span>Deliver</span>
            </span>
          </HeadingStyle>
        </ContentStyle>
      </SectionWrapperStyle>
    </SectionStyle>
  );
};

export default HeroSection;
