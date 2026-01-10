import { FiX, FiMail } from "react-icons/fi";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { SIGN_UP_OPTION } from "../../../../../constants/authOptions";

export default function SignUpModal({
  open,
  onClose,
  onSwitchToSignIn,
  setSignUpType,
}) {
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
        <h2 className="mb-8 font-serif text-4xl">Join Medium.</h2>

        {/* Buttons */}
        <div className="space-y-4">
          <AuthButton icon={<FaGoogle />} text="Sign up with Google" />
          <AuthButton icon={<FaFacebookF />} text="Sign up with Facebook" />
          <AuthButton
            icon={<FiMail />}
            text="Sign up with email"
            onClick={() => {
              setSignUpType(SIGN_UP_OPTION.EMAIL);
            }}
          />
        </div>

        {/* Switch */}
        <p className="mt-8 text-sm">
          Already have an account?{" "}
          <span onClick={onSwitchToSignIn} className="cursor-pointer underline">
            Sign in
          </span>
        </p>

        {/* Legal */}
        <p className="mt-6 text-xs text-gray-500">
          By clicking “Sign up”, you accept Medium’s{" "}
          <span className="underline">Terms of Service</span> and{" "}
          <span className="underline">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}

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
