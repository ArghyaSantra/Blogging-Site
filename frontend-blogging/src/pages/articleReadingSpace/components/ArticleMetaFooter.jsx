import avatar from "../../../assets/avatar.png";

export default function ArticleMetaFooter() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <div className="space-y-10">
        {/* Publication */}
        <div className="flex items-start justify-between gap-6">
          <div className="flex gap-4">
            {/* Publication icon */}
            <div className="flex h-12 w-12 items-center justify-center rounded bg-yellow-400 text-xl font-bold text-black">
              JS
            </div>

            {/* Publication text */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Published in JavaScript in Plain English
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                170K followers · Last published 16 hours ago
              </p>
              <p className="mt-3 text-sm text-gray-700 max-w-lg">
                New JavaScript and Web Development content every day. Follow to
                join our 3.5M+ monthly readers.
              </p>
            </div>
          </div>

          {/* Follow button */}
          <button className="rounded-full border border-gray-900 px-5 py-1.5 text-sm font-medium hover:bg-gray-100 transition">
            Follow
          </button>
        </div>

        {/* Author */}
        <div className="flex items-start justify-between gap-6">
          <div className="flex gap-4">
            {/* Avatar */}
            <img
              src={avatar}
              alt="Author"
              className="h-12 w-12 rounded-full object-cover"
            />

            {/* Author text */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Written by Sanjeevani Bhandari
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                2K followers · 30 following
              </p>
              <p className="mt-3 text-sm text-gray-700">Software Engineer</p>
            </div>
          </div>

          {/* Follow button */}
          <button className="rounded-full border border-gray-900 px-5 py-1.5 text-sm font-medium hover:bg-gray-100 transition">
            Follow
          </button>
        </div>
      </div>
    </section>
  );
}
