import { FiBookmark, FiMoreHorizontal } from "react-icons/fi";

function ArticlePreviewInCard({ article }) {
  return (
    <div className="space-y-3">
      {/* Image */}
      <img
        src={article.image}
        alt={article.title}
        className="h-40 w-full rounded-lg object-cover"
      />

      {/* Meta */}
      <p className="text-xs text-gray-500">
        In {article.publication}
        {article.author && ` · by ${article.author}`}
      </p>

      {/* Title */}
      <h3 className="font-semibold leading-snug text-gray-900">
        {article.title}
      </h3>

      {/* Subtitle */}
      <p className="text-sm text-gray-600">{article.subtitle}</p>

      {/* Stats */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-3">
          <span>⭐ {article.date}</span>
          <span>👏 {article.claps}</span>
          <span>💬 {article.comments}</span>
        </div>

        <div className="flex items-center gap-3 text-base">
          <FiBookmark />
          <FiMoreHorizontal />
        </div>
      </div>
    </div>
  );
}

export default ArticlePreviewInCard;
