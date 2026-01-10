import { useState } from "react";
import { FiX, FiMail, FiLock } from "react-icons/fi";
import handleEmailSignUp from "./handleEmailSignUp";

export default function EmailSignUpModal({
  open,
  onClose,
  onSwitchToSignIn,
  onSuccess,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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

        {/* Icon */}
        <div className="mb-6 flex justify-center">
          <FiMail size={36} />
        </div>

        {/* Title */}
        <h2 className="mb-10 font-serif text-3xl">Sign up with email</h2>

        {/* Inputs */}
        <div className="space-y-6 text-left">
          {/* Email */}
          <div>
            <label className="mb-1 block text-sm font-medium">Your email</label>
            <input
              type="email"
              placeholder="Enter your email address"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Password (added) */}
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="password"
                placeholder="Create a password"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() =>
            handleEmailSignUp({
              email,
              password,
              onSuccess,
              onClose,
              setLoading,
              setError,
            })
          }
          className="mt-10 rounded-full bg-black px-8 py-3 text-sm font-medium text-white hover:bg-gray-900"
        >
          {loading ? "Creating account..." : "Create account"}{" "}
        </button>
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        {/* Links */}
        <div className="mt-6 space-y-4 text-sm">
          <p className="underline cursor-pointer">Back to sign up options</p>

          <p>
            Already have an account?{" "}
            <span
              className="cursor-pointer underline"
              onClick={onSwitchToSignIn}
            >
              Sign in
            </span>
          </p>
        </div>

        {/* Footer (as in image) */}
        <p className="mt-8 text-xs text-gray-500">
          By clicking “Create Account”, you accept Medium’s{" "}
          <span className="underline">Terms of Service</span> and{" "}
          <span className="underline">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}
