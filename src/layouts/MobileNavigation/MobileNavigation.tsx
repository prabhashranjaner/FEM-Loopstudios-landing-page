import NavList from "../../components/NavList/NavList";
import { NavigationStyle } from "./MobileNavigation.style";

const MobileNavigation = ({ isMenuActive }: { isMenuActive: boolean }) => {
  return (
    <NavigationStyle className={isMenuActive ? "active" : ""}>
      <nav>
        <NavList />{" "}
      </nav>
    </NavigationStyle>
  );
};

export default MobileNavigation;
