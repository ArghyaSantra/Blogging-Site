import { BsBookmarkPlus, BsThreeDots } from "react-icons/bs";
import { FiHeart, FiMessageCircle, FiPlay } from "react-icons/fi";
import avatar from "../../../assets/avatar.png";

export default function Heading() {
  return (
    <article className="mx-auto max-w-3xl px-4 mt-10">
      {/* Publication */}
      <div className="mb-6 flex items-center gap-3 text-sm text-gray-600">
        <div className="flex h-8 w-8 items-center justify-center rounded bg-yellow-400 font-bold text-black">
          JS
        </div>
        <span className="font-medium">JavaScript in Plain English</span>

        <span className="rounded-full border px-3 py-1 text-xs text-gray-500">
          ✨ Member-only story
        </span>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-extrabold leading-tight text-gray-900">
        How Frontend Developers Can Handle Millions of API Requests Without
        Crashing Everything
      </h1>

      {/* Subtitle */}
      <p className="mt-4 text-lg text-gray-600">
        Scaling isn’t just a backend problem. Here’s how frontend devs can keep
        apps fast, resilient, and sane when millions of requests hit.
      </p>

      {/* Author row */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={avatar}
            alt="Author"
            className="h-9 w-9 rounded-full object-cover"
          />

          <div className="text-sm">
            <p className="font-medium text-gray-900">Sanjeevani Bhandari</p>
            <p className="text-gray-500">4 min read · Sep 15, 2025</p>
          </div>

          <button className="ml-3 rounded-full border border-gray-900 px-4 py-1 text-sm font-medium hover:bg-gray-100 transition">
            Follow
          </button>
        </div>
      </div>

      {/* Action bar */}
      <div className="mt-6 flex items-center justify-between border-y py-3 text-sm text-gray-600">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1">
            <FiHeart /> <span>553</span>
          </div>
          <div className="flex items-center gap-1">
            <FiMessageCircle /> <span>15</span>
          </div>
        </div>

        <div className="flex items-center gap-5 text-lg">
          <BsBookmarkPlus />
          <FiPlay />
          <BsThreeDots />
        </div>
      </div>
    </article>
  );
}
