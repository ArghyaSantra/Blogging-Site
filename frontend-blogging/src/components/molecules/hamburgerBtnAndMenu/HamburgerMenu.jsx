import { useEffect } from "react";
import {
  FiHome,
  FiBookmark,
  FiUser,
  FiFileText,
  FiBarChart2,
  FiUserPlus,
  FiPlus,
} from "react-icons/fi";

const HamburgerMenu = ({ open, onClose }) => {
  // close on ESC
  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [onClose]);

  return (
    <>
      {/* Drawer */}
      <aside
        className={`fixed top-20 left-0 z-50 h-full w-64 bg-white
        transform transition-transform duration-500 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <nav className="p-4 space-y-6 text-gray-700">
          <MenuItem icon={<FiHome />} label="Home" active />
          <MenuItem icon={<FiBookmark />} label="Library" />
          <MenuItem icon={<FiUser />} label="Profile" />
          <MenuItem icon={<FiFileText />} label="Stories" />
          <MenuItem icon={<FiBarChart2 />} label="Stats" />

          <hr />

          <MenuItem icon={<FiUserPlus />} label="Following" />

          <div className="flex items-start gap-3 text-sm text-gray-500">
            <FiPlus className="mt-1" />
            <div>
              <p>Find writers and publications to follow.</p>
              <button className="underline mt-1">See suggestions</button>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
};

const MenuItem = ({ icon, label, active }) => (
  <button
    className={`flex items-center gap-4 w-full text-left px-2 py-2 rounded-md
      ${active ? "font-medium text-black" : "hover:text-black"}`}
  >
    <span className="text-lg">{icon}</span>
    <span>{label}</span>
  </button>
);

export default HamburgerMenu;
