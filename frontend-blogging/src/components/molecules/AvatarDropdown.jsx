import { useContext, useEffect, useRef, useState } from "react";
import { FiSettings, FiHelpCircle, FiLogOut } from "react-icons/fi";
import avatar from "../../assets/avatar.png";
import LoginContext from "../../context/LoginContext";
import { useNavigate } from "react-router-dom";

const AvatarDropdown = () => {
  const [open, setOpen] = useState(false);
  const navigation = useNavigate();
  const { isLoggedIn, setIsLoggedIn } = useContext(LoginContext);

  const ref = useRef(null);

  // close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      {/* Avatar */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className={`clickable h-8 w-8 rounded-full overflow-hidden 
              focus:outline-none transition-all
              ${open ? "ring-2 ring-black ring-offset-2" : ""}`}
        aria-label="Open profile menu"
      >
        <img
          src={avatar}
          alt="User avatar"
          className="h-full w-full object-cover"
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white shadow-lg border text-gray-700">
          {/* Profile section */}
          <div className="flex items-center gap-3 p-4">
            <img src={avatar} alt="User" className="h-10 w-10 rounded-full" />
            <div>
              <p className="font-medium">Arghya Santra</p>
              <p className="text-sm text-gray-500">View profile</p>
            </div>
          </div>

          <hr />

          {/* Menu items */}
          <MenuItem icon={<FiSettings />} label="Settings" />
          <MenuItem icon={<FiHelpCircle />} label="Help" />

          <hr />

          <MenuItem label="Become a Medium member ✨" />
          <MenuItem label="Apply to the Partner Program" />

          <hr />

          {/* Sign out */}
          <div className="p-4">
            <button
              className="w-full text-left text-sm hover:text-black"
              onClick={() => {
                setIsLoggedIn(false);
                navigation("/");
                return;
              }}
            >
              Sign out
            </button>
            <p className="text-xs text-gray-400 mt-1">ar••••••••••@gmail.com</p>
          </div>

          <hr />

          {/* Footer links */}
          <div className="group p-4 text-xs text-gray-400 flex flex-wrap gap-3">
            <span>About</span>
            <span>Blog</span>
            <span>Careers</span>
            <span>Privacy</span>
            <span>Terms</span>
            <span>More</span>
          </div>
        </div>
      )}
    </div>
  );
};

const MenuItem = ({ icon, label }) => (
  <button className="flex items-center gap-3 w-full px-4 py-2 hover:bg-gray-50 text-sm">
    {icon && <span className="text-gray-500">{icon}</span>}
    <span>{label}</span>
  </button>
);

export default AvatarDropdown;
