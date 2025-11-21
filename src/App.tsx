import { useState } from "react";
import {
  AboutSection,
  CreationSection,
  Footer,
  Header,
  HeroSection,
  MobileNavigation,
} from "./layouts";
import GlobalStyle from "./styles/GlobalStyles";

function App() {
  const [isMenuActive, setIsMenuActive] = useState(false);
  return (
    <>
      <GlobalStyle />
      <MobileNavigation isMenuActive={isMenuActive} />
      <Header setIsMenuActive={setIsMenuActive} isMenuActive={isMenuActive} />
      <HeroSection />
      <AboutSection />
      <CreationSection />
      <Footer />
    </>
  );
}

export default App;
