import { FaRegHandPaper, FaRegCommentDots } from "react-icons/fa";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { FiBookmark } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const ArticleCard = ({ id, title }) => {
  const navigate = useNavigate();

  return (
    <article
      className="w-200 flex justify-between gap-6 py-6 border-b"
      onClick={() => navigate(`/read/${id}`)}
    >
      {/* LEFT CONTENT */}
      <div className="flex-1">
        {/* Publication */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <span className="font-medium">In Level Up Coding</span>
          <span>by ZIRU</span>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 leading-snug">
          {title}
        </h2>

        {/* Subtitle */}
        <p className="text-gray-600 mt-2">
          The secret isn’t better tools or more experience—it’s knowing when
          “good enough” actually is good enough
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-6 text-sm text-gray-500 mt-4">
          <span>Jul 22, 2025</span>

          <div className="flex items-center gap-1">
            <FaRegHandPaper />
            <span>4.3K</span>
          </div>

          <div className="flex items-center gap-1">
            <FaRegCommentDots />
            <span>192</span>
          </div>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-4">
            <button className="hover:text-gray-800">
              <FiBookmark size={18} />
            </button>
            <button className="hover:text-gray-800">
              <HiOutlineDotsHorizontal size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="w-40 h-28 flex-shrink-0">
        <img
          src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
          alt="Article cover"
          className="w-full h-full object-cover rounded-md"
        />
      </div>
    </article>
  );
};

export default ArticleCard;
