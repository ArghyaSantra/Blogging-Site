import { useState } from "react";
import Header from "./Header";
import SignInModal from "./auth/SignInModal";
import LandingHero from "./LandingHero";
import FooterLinks from "../../../components/organisms/FooterLinks";
import SignUpModal from "./auth/SignUpModal";
import authModes from "../../../constants/authModes";
import { pageTransition } from "../../../animations/pageTransitions";
import { motion } from "framer-motion";

export default function MainLayout({ children }) {
  const [authMode, setAuthMode] = useState(null);

  return (
    <motion.main {...pageTransition}>
      <>
        <Header onSignInClick={() => setAuthMode(authModes.SIGN_IN)} />
        <LandingHero onSignUpClick={() => setAuthMode(authModes.SIGN_UP)} />
        <FooterLinks bgColor="cream" />
        {children}
        <SignInModal
          open={authMode === authModes.SIGN_IN}
          onClose={() => setAuthMode(null)}
          onSwitchToSignUp={() => setAuthMode(authModes.SIGN_UP)}
        />
        <SignUpModal
          open={authMode === authModes.SIGN_UP}
          onClose={() => setAuthMode(null)}
          onSwitchToSignIn={() => setAuthMode(authModes.SIGN_IN)}
        />{" "}
      </>
    </motion.main>
  );
}
