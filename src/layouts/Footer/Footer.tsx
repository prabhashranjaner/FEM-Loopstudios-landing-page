import Logo from "../../components/Logo/Logo";
import {
  FooterElStyle,
  FooterListStyle,
  FooterWraperStyle,
  IconsStyle,
  LeftSideStyle,
  RightSideStyle,
} from "./Footer.style";

const Footer = () => {
  return (
    <FooterElStyle>
      <FooterWraperStyle>
        <LeftSideStyle>
          <Logo />
          <FooterListStyle>
            <li>About</li>
            <li>Careers</li>
            <li>Events</li>
            <li>Products</li>
            <li>Support</li>
          </FooterListStyle>
        </LeftSideStyle>

        <RightSideStyle>
          <IconsStyle>
            <img alt="facebook" src="/images/icon-facebook.svg" />
            <img alt="facebook" src="/images/icon-twitter.svg" />
            <img alt="facebook" src="/images/icon-pinterest.svg" />
            <img alt="facebook" src="/images/icon-instagram.svg" />
          </IconsStyle>

          <p>&copy; 2025 Loopstudios. All rights reserved.</p>
        </RightSideStyle>
      </FooterWraperStyle>
    </FooterElStyle>
  );
};

export default Footer;
