import avatar from "../../../assets/avatar.png";

const ArticleInfo = () => {
  return (
    <section className="space-y-4 w-100 h-45 border-1 p-4">
      {/* Author */}
      <div className="flex items-center gap-3">
        <img
          src={avatar}
          alt="Author"
          className="h-8 w-8 rounded-full object-cover"
        />
        <span className="text-sm font-medium text-gray-900">Elisa Gabbert</span>
      </div>

      {/* Title */}
      <h1 className="text-xl font-bold text-gray-900 leading-tight">
        Every book I read in 2025, with commentary
      </h1>

      {/* Date */}
      <p className="text-sm text-gray-500">Dec 31, 2025</p>
    </section>
  );
};

export default ArticleInfo;
