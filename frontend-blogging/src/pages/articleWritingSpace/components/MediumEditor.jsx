import { useNavigate } from "react-router-dom";
import EditorBody from "./EditorBody";
import EditorNavbar from "./EditorNavbar";
import { pageTransition } from "../../../animations/pageTransitions";
import { motion } from "framer-motion";

export default function MediumEditor() {
  const navigate = useNavigate();
  return (
    <motion.main {...pageTransition}>
      <>
        <EditorNavbar onMediumLogoClick={() => navigate(`/`)} />
        <EditorBody />
      </>
    </motion.main>
  );
}
