import {
  FiHeart,
  FiMessageCircle,
  FiBookmark,
  FiShare,
  FiMoreHorizontal,
} from "react-icons/fi";

export default function ArticleActionBar() {
  return (
    <div className="mx-auto max-w-3xl px-4">
      <div className="flex items-center justify-between py-3 text-gray-500">
        {/* Left actions */}
        <div className="flex items-center gap-6 text-sm">
          <button className="flex items-center gap-1 hover:text-gray-700 transition">
            <FiHeart />
            <span>553</span>
          </button>

          <button className="flex items-center gap-1 hover:text-gray-700 transition">
            <FiMessageCircle />
            <span>15</span>
          </button>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-6 text-lg">
          <button className="hover:text-gray-700 transition">
            <FiBookmark />
          </button>

          <button className="hover:text-gray-700 transition">
            <FiShare />
          </button>

          <button className="hover:text-gray-700 transition">
            <FiMoreHorizontal />
          </button>
        </div>
      </div>
    </div>
  );
}
