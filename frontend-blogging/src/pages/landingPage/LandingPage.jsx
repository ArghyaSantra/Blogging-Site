import ArticleTabs from "../../components/tabsUI/Tabs";
import ArticleInfo from "../../components/organisms/articleSuggestions/articleInfo";
import RecommendedTopics from "../../components/organisms/recommendedTopics/RecommendedTopics";
import ProbableFollowList from "../../components/organisms/probableFollowList/ProbableFollowList";
import ReadingListInfo from "../../components/organisms/bookmarkPlus/BookMarkPlus";
import { motion } from "framer-motion";
import { pageTransition } from "../../animations/pageTransitions";

const LandingPage = () => {
  return (
    <motion.main {...pageTransition}>
      <div className="flex justify-center mb-5">
        <ArticleTabs />
        <div className="flex flex-col gap-10">
          <ArticleInfo />
          <RecommendedTopics />
          <ProbableFollowList />
          <ReadingListInfo />
        </div>
      </div>
    </motion.main>
  );
};

export default LandingPage;
