import { useContext, useState } from "react";
import Header from "./Header";
import SignInModal from "./auth/signIn/SignInModal";
import LandingHero from "./LandingHero";
import FooterLinks from "../../../components/organisms/FooterLinks";
import SignUpModal from "./auth/signUp/SignUpModal";
import authModes from "../../../constants/authModes";
import { pageTransition } from "../../../animations/pageTransitions";
import { motion } from "framer-motion";
import EmailSignUpModal from "./auth/signUp/EmailSignUpModal";
import { SIGN_IN_OPTION, SIGN_UP_OPTION } from "../../../constants/authOptions";
import EmailSignInModal from "./auth/signIn/EmailSignInModal";
import LoginContext from "../../../context/LoginContext";
import { useNavigate } from "react-router-dom";

export default function MainLayout({ children }) {
  const [authMode, setAuthMode] = useState(null);
  const [signInType, setSignInType] = useState(null);
  const [signUpType, setSignUpType] = useState(null);
  const { isLoggedIn, setIsLoggedIn } = useContext(LoginContext);
  const navigate = useNavigate();

  return (
    <motion.main {...pageTransition}>
      <>
        <Header onSignInClick={() => setAuthMode(authModes.SIGN_IN)} />
        <LandingHero onSignUpClick={() => setAuthMode(authModes.SIGN_UP)} />
        <FooterLinks bgColor="cream" />
        {children}
        <div>
          <SignInModal
            open={authMode === authModes.SIGN_IN && !signInType}
            onClose={() => setAuthMode(null)}
            onSwitchToSignUp={() => setAuthMode(authModes.SIGN_UP)}
            setSignInType={setSignInType}
          />
          <EmailSignInModal
            open={
              authMode === authModes.SIGN_IN &&
              signInType === SIGN_IN_OPTION.EMAIL
            }
            onClose={() => {
              setAuthMode(null);
              setSignUpType(null);
              setSignInType(null);
            }}
            onSwitchToSignUp={() => setAuthMode(authModes.SIGN_UP)}
            onBackToSignInOptions={() => {
              setSignInType(null);
              setSignUpType(null);
            }}
            onSuccess={(userId) => {
              setIsLoggedIn(true);
              navigate(`/:${userId}`);
            }}
          />
        </div>
        <div>
          <SignUpModal
            open={authMode === authModes.SIGN_UP && !signUpType}
            onClose={() => setAuthMode(null)}
            onSwitchToSignIn={() => setAuthMode(authModes.SIGN_IN)}
            setSignUpType={setSignUpType}
          />
          <EmailSignUpModal
            open={
              authMode === authModes.SIGN_UP &&
              signUpType === SIGN_UP_OPTION.EMAIL
            }
            onClose={() => {
              setAuthMode(null);
              setSignUpType(null);
              setSignInType(null);
            }}
            onSuccess={(userId) => {
              setIsLoggedIn(true);
              navigate(`/:${userId}`);
            }}
            onSwitchToSignIn={() => setAuthMode(authModes.SIGN_IN)}
          />
        </div>
      </>
    </motion.main>
  );
}
