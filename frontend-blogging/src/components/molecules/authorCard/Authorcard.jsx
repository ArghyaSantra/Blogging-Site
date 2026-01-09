export default function AuthorCard({ author }) {
  return (
    <div className="flex items-start justify-between gap-4">
      {/* Left */}
      <div className="flex items-start gap-3">
        <img
          src={author.avatar}
          alt={author.name}
          className="h-10 w-10 rounded-full object-cover"
        />

        <div>
          <h3 className="text-lg font-semibold text-gray-900 leading-tight">
            {author.name}
          </h3>
          <p className="mt-1 text-sm text-gray-500">{author.bio}</p>
        </div>
      </div>

      {/* Follow */}
      <button
        className={`rounded-full px-5 py-1.5 text-sm font-medium transition
          ${
            author.isFollowing
              ? "bg-black text-white"
              : "border border-gray-900 text-gray-900 hover:bg-gray-100"
          }`}
      >
        {author.isFollowing ? "Following" : "Follow"}
      </button>
    </div>
  );
}
