export default function Header({ onSignInClick }) {
  return (
    <header className="border-b bg-[#faf6ef]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <span className="font-serif text-3xl font-bold">Medium</span>

        {/* Nav */}
        <nav className="flex items-center gap-6 text-sm">
          <button>Our story</button>
          <button>Membership</button>
          <button>Write</button>

          <button
            onClick={onSignInClick}
            className="rounded-full bg-black px-5 py-2 text-white"
          >
            Sign in
          </button>
        </nav>
      </div>
    </header>
  );
}
