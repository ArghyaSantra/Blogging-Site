import { FiPlus } from "react-icons/fi";

function EditorBody() {
  return (
    <main className="pt-32">
      <div className="mx-auto max-w-3xl px-4">
        {/* Title */}
        <input
          placeholder="Title"
          className="w-full border-none p-0 font-serif text-5xl font-medium text-gray-900 placeholder-gray-300 focus:outline-none"
        />

        {/* Story input row */}
        <div className="mt-8 flex items-start gap-4">
          {/* Plus button */}
          <button className="mt-2 flex h-8 w-8 items-center justify-center rounded-full border text-gray-400 hover:text-gray-700">
            <FiPlus />
          </button>

          {/* Story */}
          <textarea
            placeholder="Tell your story..."
            rows={1}
            className="w-full resize-none border-none p-0 text-xl leading-relaxed text-gray-800 placeholder-gray-400 focus:outline-none"
          />
        </div>
      </div>
    </main>
  );
}

export default EditorBody;
