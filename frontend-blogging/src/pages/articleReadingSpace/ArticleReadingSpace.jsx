import React from "react";
import Heading from "./components/Heading";
import ArticleBody from "./components/ArticleBody";
import ArticleActionBar from "./components/ArticleActionBar";
import ArticleMetaFooter from "./components/ArticleMetaFooter";
import ResponsesSection from "./components/responseSection/ResponsesSection";
import MoreFromSection from "./components/moreFromSection/MoreFromSection";
import RecommendedSection from "./components/recommendedSection/RecommendedSection";
import FooterLinks from "../../components/organisms/FooterLinks";

const ArticleReadingSpace = () => {
  return (
    <div className="flex flex-col gap-4">
      <Heading />
      <ArticleBody />
      <ArticleActionBar />
      <ArticleMetaFooter />
      <ResponsesSection />
      <MoreFromSection />
      <RecommendedSection />
      <FooterLinks />
    </div>
  );
};

export default ArticleReadingSpace;
