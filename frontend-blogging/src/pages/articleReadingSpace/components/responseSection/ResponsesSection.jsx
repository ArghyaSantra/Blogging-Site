import { FiMoreHorizontal } from "react-icons/fi";
import { responses } from "./responses";

export default function ResponsesSection() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      {/* Header */}
      <h2 className="mb-8 text-xl font-semibold text-gray-900">
        Responses (15)
      </h2>

      {/* Comment input */}
      <div className="mb-10 flex items-start gap-3">
        <img
          src="https://i.pravatar.cc/40?img=8"
          alt="You"
          className="h-9 w-9 rounded-full"
        />
        <input
          placeholder="What are your thoughts?"
          className="w-full rounded-md bg-gray-100 px-4 py-2 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-gray-300"
        />
      </div>

      {/* Responses list */}
      <div className="space-y-10">
        {responses.map((item) => (
          <div key={item.id} className="flex gap-4">
            <img
              src={item.avatar}
              alt={item.author}
              className="h-10 w-10 rounded-full"
            />

            <div className="flex-1">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{item.author}</p>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>

                <FiMoreHorizontal className="text-gray-400" />
              </div>

              {/* Content */}
              <p className="mt-3 text-gray-800 leading-relaxed">
                {item.content}
              </p>

              {/* Actions */}
              <div className="mt-4 flex items-center gap-6 text-sm text-gray-500">
                <span>👏 {item.claps}</span>
                <span>{item.replies} replies</span>
                <button className="hover:text-gray-700 transition">
                  Reply
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See all */}
      <div className="mt-12">
        <button className="rounded-full border border-gray-900 px-6 py-2 text-sm font-medium hover:bg-gray-100 transition">
          See all responses
        </button>
      </div>
    </section>
  );
}
