const topics = [
  "Data Science",
  "Self Improvement",
  "Politics",
  "Relationships",
  "Cryptocurrency",
  "Productivity",
  "Machine Learning",
];

export default function RecommendedTopics() {
  return (
    <div className="max-w-md">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Recommended topics
      </h2>

      {/* Pills */}
      <div className="flex flex-wrap gap-3">
        {topics.map((topic) => (
          <button
            key={topic}
            className="rounded-full bg-gray-100 px-5 py-2 text-sm text-gray-800
                       hover:bg-gray-200 hover:cursor-pointer transition"
          >
            {topic}
          </button>
        ))}
      </div>

      {/* See more */}
      <button className="mt-6 text-sm text-gray-500 hover:text-gray-700 hover:cursor-pointer transition">
        See more topics
      </button>
    </div>
  );
}
