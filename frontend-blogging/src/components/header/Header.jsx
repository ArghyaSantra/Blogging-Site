import { SiMedium } from "@icons-pack/react-simple-icons";
import Logo from "../../assets/facebook.svg?react";
import SearchBar from "../atoms/SearchBar";
import HeaderRightBlock from "../HeaderRightBlock";
import HamburgerBtn from "../molecules/hamburgerBtnAndMenu/HamburgerBtn";

const Header = () => {
  return (
    <header className="flex items-center justify-between pt-3 px-4">
      {/* Left */}
      <div className="flex items-center gap-4 pl-2">
        <HamburgerBtn size={28} />
        <SiMedium size={50} />
        <SearchBar />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4 pr-2">
        <HeaderRightBlock />
      </div>
    </header>
  );
};

export default Header;
