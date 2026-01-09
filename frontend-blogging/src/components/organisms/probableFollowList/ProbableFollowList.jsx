import AuthorCard from "../../molecules/authorCard/Authorcard";
import authors from "./authors";

export default function ProbableFollowList() {
  return (
    <div className="max-w-md">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Who to follow
      </h2>

      {/* Pills */}
      <div className="flex flex-col gap-3">
        {authors.map((author) => (
          <AuthorCard key={author.id} author={author} />
        ))}
      </div>

      {/* See more */}
      <button className="mt-6 text-sm text-gray-500 hover:text-gray-700 hover:cursor-pointer transition">
        See more suggestions
      </button>
    </div>
  );
}
