import ArticlePreviewInCard from "../../organisms/ArticlePreviewInCard";
import { recommendedArticles } from "./recommendedArticles";

export default function RecommendedSection() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      {/* Heading */}
      <h2 className="mb-10 text-center text-xl font-semibold text-gray-900">
        Recommended From Medium
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {recommendedArticles.map((article) => (
          <ArticlePreviewInCard key={article.id} article={article} />
        ))}
      </div>

      {/* CTA buttons */}
      <div className="mt-14 flex justify-center gap-6">
        <button className="rounded-full border border-gray-900 px-6 py-2 text-sm font-medium hover:bg-gray-100 transition">
          See Recommendations
        </button>
      </div>
    </section>
  );
}
