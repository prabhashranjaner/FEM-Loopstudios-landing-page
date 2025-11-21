import { useState } from "react";
import {
  DesktopNavigationStyle,
  HamburgerWrapperStyle,
  HeaderElStyle,
  HeaderWrapperStyle,
} from "./Header.style";
import Logo from "../../components/Logo/Logo";
import NavList from "../../components/NavList/NavList";

const Header = ({
  isMenuActive,
  setIsMenuActive,
}: {
  isMenuActive: boolean;
  setIsMenuActive: (val: boolean) => void;
}) => {
  const [background, setBackground] = useState(false);

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      const scrollY = window.pageYOffset;
      if (scrollY > 200) {
        setBackground(true);
      } else {
        setBackground(false);
      }
    });
  }

  return (
    <HeaderElStyle className={background ? "active" : ""}>
      <HeaderWrapperStyle>
        <div>
          <Logo />
        </div>

        <div>
          <DesktopNavigationStyle>
            <NavList />
          </DesktopNavigationStyle>
          <HamburgerWrapperStyle>
            {isMenuActive ? (
              <img
                alt="close"
                src="/images/icon-close.svg"
                onClick={() => setIsMenuActive(false)}
              />
            ) : (
              <img
                alt="close"
                src="/images/icon-hamburger.svg"
                onClick={() => setIsMenuActive(true)}
              />
            )}
          </HamburgerWrapperStyle>
        </div>
      </HeaderWrapperStyle>
    </HeaderElStyle>
  );
};

export default Header;
