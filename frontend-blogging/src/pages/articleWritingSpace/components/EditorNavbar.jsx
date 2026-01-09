import { FiBell, FiMoreHorizontal } from "react-icons/fi";
import AvatarDropdown from "../../../components/molecules/AvatarDropdown";

function EditorNavbar({ onMediumLogoClick }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-10 bg-white border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Left */}
        <div className="flex items-center gap-2">
          <span
            className="text-2xl font-serif font-bold clickable"
            onClick={onMediumLogoClick}
          >
            Medium
          </span>
          <span className="text-sm text-gray-500">Draft</span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <button className="rounded-full bg-green-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-green-700">
            Publish
          </button>

          <FiMoreHorizontal className="text-xl text-gray-600" />
          <FiBell className="text-xl text-gray-600" />

          <AvatarDropdown />
        </div>
      </div>
    </header>
  );
}

export default EditorNavbar;
