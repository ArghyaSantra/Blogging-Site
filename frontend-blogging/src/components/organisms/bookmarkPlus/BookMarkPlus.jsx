import { FiBookmark } from "react-icons/fi";

export default function ReadingListInfo() {
  return (
    <div className="max-w-md text-gray-600">
      {/* Title */}
      <h2 className="mb-4 text-xl font-semibold text-gray-900">Reading list</h2>

      {/* Description */}
      <p className="text-sm leading-relaxed">
        Click the{" "}
        <span className="inline-flex items-center mx-1">
          <FiBookmark className="text-gray-700" size={16} />
        </span>
        on any story to easily add it to your reading list or a custom list that
        you can share.
      </p>

      {/* Footer links */}
      <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500">
        {[
          "Help",
          "Status",
          "About",
          "Careers",
          "Press",
          "Blog",
          "Privacy",
          "Rules",
          "Terms",
          "Text to speech",
        ].map((item) => (
          <button key={item} className="hover:text-gray-700 transition">
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
