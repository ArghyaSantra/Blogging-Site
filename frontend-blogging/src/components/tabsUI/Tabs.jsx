import { useState } from "react";
import ForYouArticles from "./ForYouArticles";
import FeaturedArticles from "./FeaturedArticles";

const tabs = ["For you", "Featured"];

export default function ArticleTabs() {
  const [activeTab, setActiveTab] = useState("For you");

  return (
    <div className="w-full max-w-3xl ml-10 mr-20 mt-10">
      {/* Tabs */}
      <div className="flex gap-8 border-b">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative pb-3 text-sm font-medium transition-colors
              ${
                activeTab === tab
                  ? "text-black"
                  : "text-gray-400 hover:text-black"
              }`}
          >
            {tab}

            {/* Underline */}
            {activeTab === tab && (
              <span className="absolute left-0 bottom-0 h-0.5 w-full bg-black" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mt-6">
        {activeTab === "For you" && <ForYouArticles />}
        {activeTab === "Featured" && <FeaturedArticles />}
      </div>
    </div>
  );
}
