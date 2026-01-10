import { useState } from "react";
import { FiX, FiMail, FiLock } from "react-icons/fi";
import handleEmailSignIn from "./handleEmailSignIn";

export default function EmailSignInModal({
  open,
  onClose,
  onSwitchToSignUp,
  onBackToSignInOptions,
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
        <h2 className="mb-10 font-serif text-3xl">Sign in with email</h2>

        {/* Email input */}
        <div className="flex flex-col gap-4">
          <div className="text-left">
            <label className="mb-1 block text-sm font-medium">Your email</label>
            <input
              type="email"
              placeholder="Enter your email address"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          <div>
            <label className="text-left mb-1 block text-sm font-medium">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="password"
                placeholder="Enter your password"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() =>
            handleEmailSignIn({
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
          Sign In
        </button>

        {/* Back link */}
        <p
          className="mt-6 cursor-pointer text-sm underline clickable"
          onClick={onBackToSignInOptions}
        >
          Back to sign in options
        </p>
      </div>
    </div>
  );
}
