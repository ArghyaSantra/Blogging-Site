import ArticleCard from "../organisms/articlePreview/ArticleCard";
import { forYouArticles } from "./articles";

function ForYouArticles() {
  return (
    <div className="space-y-4">
      {forYouArticles.map((article) => (
        <ArticleCard key={article.id} id={article.id} title={article.title} />
      ))}
    </div>
  );
}

export default ForYouArticles;
