import { useContext } from "react";
import { FaGoogle, FaFacebookF, FaApple, FaXTwitter } from "react-icons/fa6";
import { FiMail, FiX } from "react-icons/fi";
import LoginContext from "../../../../../context/LoginContext";
import { SIGN_IN_OPTION } from "../../../../../constants/authOptions";

export default function SignInModal({
  open,
  onClose,
  onSwitchToSignUp,
  setSignInType,
}) {
  const { setIsLoggedIn } = useContext(LoginContext);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md rounded-xl bg-white px-8 py-10 text-center">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 text-gray-500 hover:text-black"
        >
          <FiX size={22} />
        </button>

        {/* Title */}
        <h2 className="mb-8 font-serif text-4xl">Welcome back.</h2>

        {/* Buttons */}
        <div className="space-y-4">
          <AuthButton
            icon={<FaGoogle />}
            text="Sign in with Google"
            onClick={() => {
              setIsLoggedIn(true);
            }}
          />
          <AuthButton icon={<FaFacebookF />} text="Sign in with Facebook" />
          <AuthButton icon={<FaApple />} text="Sign in with Apple" />
          <AuthButton icon={<FaXTwitter />} text="Sign in with X" />
          <AuthButton
            icon={<FiMail />}
            text="Sign in with email"
            onClick={() => setSignInType(SIGN_IN_OPTION.EMAIL)}
          />
        </div>

        {/* Footer text */}
        <div className="mt-8 space-y-4 text-sm">
          <p>
            No account?{" "}
            <span
              onClick={onSwitchToSignUp}
              className="cursor-pointer underline"
            >
              Create one
            </span>
          </p>

          <p className="text-gray-600">
            Forgot email or trouble signing in?{" "}
            <span className="cursor-pointer underline">Get help</span>
          </p>
        </div>

        {/* Legal */}
        <p className="mt-8 text-xs text-gray-500">
          By clicking “Sign in”, you accept Medium’s{" "}
          <span className="underline">Terms of Service</span> and{" "}
          <span className="underline">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}

/* Reusable button */
function AuthButton({ icon, text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-center gap-3 rounded-full border px-4 py-3 text-sm hover:bg-gray-50"
    >
      <span className="text-lg">{icon}</span>
      {text}
    </button>
  );
}
