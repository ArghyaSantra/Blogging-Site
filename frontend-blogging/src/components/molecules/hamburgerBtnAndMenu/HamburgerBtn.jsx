import { useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import HamburgerMenu from "./HamburgerMenu";

const HamburgerBtn = ({ size }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setMenuOpen((prev) => !prev)}
        className={`p-2 rounded-full transition-colors
            ${menuOpen ? "bg-gray-200" : "hover:bg-gray-100"}`}
        aria-label="Toggle menu"
      >
        <RxHamburgerMenu size={size} />
      </button>

      <HamburgerMenu open={menuOpen} />
    </>
  );
};

export default HamburgerBtn;
